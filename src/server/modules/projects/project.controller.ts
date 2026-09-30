import type { Request, Response } from 'express'
import Project from './projects.model.js'
import mongoose from 'mongoose'

const create = async (req: Request, res: Response) => {
    try {
        const { Tittle, subtittle } = req.body

        if (!Tittle || !subtittle) {
            return res.status(400).json({
                message: 'title and subtitle required',
            })
        }

        if (!req.user?._id) {
            return res.status(401).json({
                message: 'Unauthorized',
            })
        }

        const proj = await Project.create({
            Tittle,
            subtittle,
            createdBy: new mongoose.Types.ObjectId(req.user._id),
        })

        console.log(proj)

        res.status(201).json({
            message: 'Project created',
            proj,
        })
    } catch (error) {
        console.log(error)

        res.status(500).json({
            message: 'Cannot create project',
        })
    }
}


const getProjects = async (req: Request, res: Response) => {
    try {
        const resp = await Project.find().populate('createdBy', 'Username Email role')

        if (!resp) {
            return res.status(404).json({
                message: "cannot get projects",
            })
        }

        res.status(200).json({ resp })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: ' cannot get'
        })
    }
}

export { create, getProjects }