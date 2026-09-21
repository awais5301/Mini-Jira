import type { Request, Response } from "express"
import User from '../models/user.model.js'



const me = async (req: Request , res: Response) => {
    try{
        const id = (req.user as {_id: string})._id;
        console.log(id)
        const user = await User.findById(id).select('-Password');
        if(!user){
            return res.status(404).json({
                message: 'user not found'
            })
        }
console.log(user.role)
        return res.status(200).json({
            message: 'user found',
            user
        })

        
    }catch(error){
        console.log(error)
        res.status(500).json({
            message: 'user errror'
        })
    }
}

const updateUser = async (req: Request, res: Response) => {
    try {
        const id = (req.user as { _id: string })._id;
        const update = req.body
        const updateUser = await User.findByIdAndUpdate(id, update, {
            new: true,
        }).select('-Password');

        if (!updateUser) {
            return res.status(404).json({
                message: "To Do not found"
            })
        }


        res.status(200).json({
            message: 'Edited',
            user: updateUser,
        })

        console.log(updateUser)
    } catch (error) {
        res.status(500).json({
            message: "Unable to edit/update"
        })
        console.log(error)
    }
}


export {  me, updateUser }