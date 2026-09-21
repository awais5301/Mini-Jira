import type { Request, Response } from "express";
import  jwt  from 'jsonwebtoken'
import User from "../models/user.model.js";
import bcrypt from 'bcrypt'


const signin = async (req: Request, res: Response) => {
    try {

        const { Email, Password } = req.body;

        const user = await User.findOne({ Email })
        if(!user){
            return res.status(400).json ({
                message: 'user not found'
            })
        }

        const match = await bcrypt.compare(Password, user.Password)
        if(!match) {
            return res.status(400).json({
                message: 'Wrong Password'
            })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET!,
            { expiresIn: '1d' }
        );


        res.status(201).json({
            message: 'Login Succesfully',
            token: token
        })
    } catch(error) {
        console.log(error)
        res.status(404).json({
            message: 'User Not Found'
        })
    }
}


const signup = async (req: Request, res: Response) => {
    try {
        const { Username, Email, Password } = req.body


        const userExist = await User.findOne({ Email });

        if (userExist) {
            return res.status(400).json({
                message: 'already exist'
            })
        }

        const salt = await bcrypt.genSalt(10);
        const Pass = await bcrypt.hash(Password, salt)

        const newUser = await User.create({
            Username,
            Email,
            Password: Pass
        });

        res.status(201).json({
            message: 'Resistere succesfully'
        })

        console.log(newUser)
    } catch(error) {
        console.log("SIGNUP ERROR:", error)
        res.status(500).json({
            message: 'unable to sign up'
        })
    }
}


// const forgot = async (req: Request, res: Response) => {
//     try{
//         const {email} = req.body
//         const user = await User.findOne({email})

//         if(!user){
//             return res.status(404).json({
//                 message: 'user not found'
//             })
//         }

        
//     }catch(error){
//         res.status(500).json({
//             message: 'unable to forgot'
//         })
//         console.log(error)
//     }
// }


export { signin, signup }