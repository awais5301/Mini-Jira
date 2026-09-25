import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../users/user.model.js";
import bcrypt from "bcrypt";


const signin = async (req: Request, res: Response) => {
  try {
    const { Email, Password } = req.body;

    const user = await User.findOne({ Email });

    if (!user) {
      return res.status(400).json({
        message: "user not found",
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        message: "Please verify your email first",
      });
    }

    const match = await bcrypt.compare(Password, user.Password);

    if (!match) {
      return res.status(400).json({
        message: "Wrong Password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "1d",
      },
    );

    return res.status(200).json({
      message: "Login Successfully",
      token,
    });
  } catch (error) {
    console.log("SIGNIN ERROR:", error);

    return res.status(500).json({
      message: "Unable to login",
    });
  }
};

const signup = async (req: Request, res: Response) => {
  try {
    const { Username, Email, Password } = req.body;

    const emailExist = await User.findOne({ Email });

    if (emailExist) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const usernameExist = await User.findOne({ Username });

    if (usernameExist) {
      return res.status(400).json({
        message: "Username already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);

    const Pass = await bcrypt.hash(Password, salt);

    const newUser = await User.create({
      Username,
      Email,
      Password: Pass,
      isVerified: false,
    });

    return res.status(201).json({
      message: "Registered successfully",
      userId: newUser._id,
    });
  } catch (error) {
    console.log("SIGNUP ERROR:", error);

    return res.status(500).json({
      message: "Unable to sign up",
    });
  }
};

export { signin, signup };
