import User from "../models/user.model.js";
import type { Request, Response } from "express";
const users = async (req: Request, res: Response) => {
    try{
        const user = await User.find().select('-Password')

        res.status(200).json({
            message: 'geteted all the user data ',
            user,
        })
        console.log('users')

    }catch(error) {
        res.status(500).json({
            messsage: 'unable to get user list'
        })
        console.log(error)
    }
}


const deleteuser = async (req: Request, res: Response) => {
    try{
        const id = req.params.id
        const delete_user= await User.findOneAndDelete({_id: id})
        console.log(id)

        if(!delete_user){
            console.log(id)
           return res.status(401).json({
                message: 'unable to delete user'
            })
            
        }
        res.status(200).json({
                message: 'user deleted'
            })
    }catch(error){
        console.log(error)
        res.status(500).json({
            message: 'delete error'
        })
    }
}


export {users , deleteuser}