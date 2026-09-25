import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';
import User from '../modules/users/user.model.js';

declare module 'express-serve-static-core' {
    interface Request {
        user?: {
            _id: string;
            role: string;
            email: string;
        };
    }
}

const authtoken = async (req: Request, res: Response, next: NextFunction) => {
    const authheader = req.headers['authorization'];
    const token = authheader && authheader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            message: 'Access Denied, token unavail'
        })
    }
    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET!) as jwt.JwtPayload & {
            id: string
        }
        const user = await User.findById(decode.id)

        if (!user) {
            return res.status(401).json({
                message: 'User not found'
            })
        }

        req.user = {
            _id: user._id.toString(),
            email: user.Email,
            role: user.role
        }

        next()
    } catch (error) {
        res.status(400).json({
            message: 'invalid token '
        })
        console.log(error)
    }
}


export default authtoken;