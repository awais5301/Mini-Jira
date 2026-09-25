import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { SendEmail } from "../../services/nodemailer.js";
import User from "../users/user.model.js";

const sendOTP = async (req: Request, res: Response) => {
  try {
    const { Email } = req.body;

    const user = await User.findOne({ Email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        message: "Email already verified",
      });
    }

    const verification = await SendEmail(Email);

    if (!verification) {
      return res.status(400).json({
        message: "Unable to send OTP",
      });
    }

    user.verificationOtp = verification;
    user.verificationOtpExpires = new Date(
      Date.now() + 10 * 60 * 1000
    );

    await user.save();

    return res.status(200).json({
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.log("SEND OTP ERROR:", error);

    return res.status(500).json({
      message: "Unable to send OTP",
    });
  }
};

const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { Email, code } = req.body;

    const user = await User.findOne({ Email });

    console.log("BEFORE:", {
      email: user?.Email,
      isVerified: user?.isVerified,
      code,
      savedOtp: user?.verificationOtp,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.verificationOtp || !user.verificationOtpExpires) {
      return res.status(400).json({
        message: "OTP not found",
      });
    }

    if (new Date() > user.verificationOtpExpires) {
      return res.status(400).json({
        message: "OTP expired",
      });
    }

    if (String(code).trim() !== String(user.verificationOtp).trim()) {
      return res.status(400).json({
        message: "Wrong OTP",
      });
    }

    user.isVerified = true;
    user.verificationOtp = undefined;
    user.verificationOtpExpires = undefined;

    await user.save();

    console.log("AFTER:", {
      email: user.Email,
      isVerified: user.isVerified,
    });

    return res.status(200).json({
      message: "Email verified successfully",
    });
  } catch (error) {
    console.log("VERIFY OTP ERROR:", error);

    return res.status(500).json({
      message: "Unable to verify OTP",
    });
  }
};

const forgotPassSendOtp = async (req: Request, res: Response) => {
  try {
    const { Email } = req.body;

    const user = await User.findOne({ Email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const verification = await SendEmail(Email);

    if (!verification) {
      return res.status(400).json({
        message: "Unable to send OTP",
      });
    }

    user.passwordResetOtp = verification;
    user.passwordResetOtpExpires = new Date(
      Date.now() + 10 * 60 * 1000
    );
    user.passwordResetVerified = false;

    await user.save();

    return res.status(200).json({
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.log("FORGOT PASSWORD OTP ERROR:", error);

    return res.status(500).json({
      message: "Unable to send OTP",
    });
  }
};

const verifyForgotOTP = async (req: Request, res: Response) => {
  try {
    const { Email, code } = req.body;

    const user = await User.findOne({ Email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.passwordResetOtp || !user.passwordResetOtpExpires) {
      return res.status(400).json({
        message: "OTP not found",
      });
    }

    if (new Date() > user.passwordResetOtpExpires) {
      return res.status(400).json({
        message: "OTP expired",
      });
    }

    if (String(code).trim() !== String(user.passwordResetOtp).trim()) {
      return res.status(400).json({
        message: "Wrong OTP",
      });
    }

    user.passwordResetVerified = true;
    user.isVerified = true;

    user.passwordResetOtp = undefined;
    user.passwordResetOtpExpires = undefined;

    await user.save();

    return res.status(200).json({
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.log("VERIFY FORGOT OTP ERROR:", error);

    return res.status(500).json({
      message: "Unable to verify OTP",
    });
  }
};
const changePassword = async (req: Request, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const match = await bcrypt.compare(currentPassword, user.Password);

    if (!match) {
      return res.status(400).json({
        message: "Current password is incorrect",
      });
    }

    user.Password = await bcrypt.hash(newPassword, 10);

    await user.save();

    return res.status(200).json({
      message: "Password changed successfully",
    });
  } catch (error) {
    console.log("CHANGE PASSWORD ERROR:", error);

    return res.status(500).json({
      message: "Unable to change password",
    });
  }
};
const resetPassword = async (req: Request, res: Response) => {
  try {
    const { Email, Password } = req.body;

    const user = await User.findOne({ Email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.passwordResetVerified) {
      return res.status(400).json({
        message: "Please verify OTP first",
      });
    }

    const hashedPassword = await bcrypt.hash(Password, 10);

    user.Password = hashedPassword;
    user.passwordResetVerified = false;

    await user.save();

    return res.status(200).json({
      message: "Password reset successfully",
    });
  } catch (error) {
    console.log("RESET PASSWORD ERROR:", error);

    return res.status(500).json({
      message: "Unable to reset password",
    });
  }
};

export {
  sendOTP,
  verifyOTP,
  forgotPassSendOtp,
  verifyForgotOTP,
  resetPassword,
  changePassword
};