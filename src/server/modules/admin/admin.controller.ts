import User from "../users/user.model.js";
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
const users = async (req: Request, res: Response) => {
  try {
    const user = await User.find().select("-Password");

    res.status(200).json({
      message: "geteted all the user data ",
      user,
    });
    console.log("users");
  } catch (error) {
    res.status(500).json({
      messsage: "unable to get user list",
    });
    console.log(error);
  }
};
const updateuserRole = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const newRole = user.role === "admin" ? "user" : "admin";

    const updateUser = await User.findByIdAndUpdate(
      id,
      {
        role: newRole,
      },
      {
        new: true,
      },
    );

    return res.status(200).json({
      message: "Role updated successfully",
      user: updateUser,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Unable to update Role",
    });
  }
};
const deleteuser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const delete_user = await User.findOneAndDelete({ _id: id });
    console.log(id);

    if (!delete_user) {
      console.log(id);
      return res.status(401).json({
        message: "unable to delete user",
      });
    }
    res.status(200).json({
      message: "user deleted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "delete error",
    });
  }
};

const createUser = async (req: Request, res: Response) => {
  try {
    const { Username, Email } = req.body;
    const Password = "123456";

    const exist = await User.findOne({ Email });
    if (exist) {
      res.status(443).json({
        message: "user already exist",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const pass = await bcrypt.hash(Password, salt);

    const newUser = await User.create({
      Username,
      Email,
      Password: pass,
    });

    res.status(200).json({
      message: "user created sucessfully",
      newUser,
    });
  } catch(error) {
    res.status(500).json({
      message: "Unable to create user",
      error
    });
console.log(error)
  }
};

export { users, deleteuser, updateuserRole , createUser};
