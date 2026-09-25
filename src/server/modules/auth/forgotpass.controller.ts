import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { SendEmail } from "../../services/nodemailer.js";
import User from "../users/user.model.js";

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

    if (code !== user.passwordResetOtp) {
      return res.status(400).json({
        message: "Wrong OTP",
      });
    }

    user.passwordResetVerified = true;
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

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(Password, salt);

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
  forgotPassSendOtp,
  verifyForgotOTP,
  resetPassword,
};