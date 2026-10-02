import type { Request, Response } from 'express'
import Project from './projects.model.js'
import mongoose from 'mongoose'
import Sprint from '../sprints/sprint.models.js'
import Issue from '../issues/issue.model.js'
import Comment from '../comments/comments.model.js'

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

const deleteProject = async (req: Request, res: Response) => {
    try {
        if (req.user?.role !== 'admin') {
            return res.status(403).json({
                message: 'Only administrators can delete projects',
            })
        }

        const id = req.params.id
        if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid project id' })
        }

        const project = await Project.findById(id)
        if (!project) {
            return res.status(404).json({ message: 'Project not found' })
        }

        const projectSprints = await Sprint.find({ project: project._id }).select('_id')
        const sprintIds = projectSprints.map((sprint) => sprint._id)
        const projectIssues = await Issue.collection
            .find({ sprint: { $in: sprintIds } })
            .project<{ _id: mongoose.Types.ObjectId }>({ _id: 1 })
            .toArray()
        const issueIds = projectIssues.map((issue) => issue._id)

        if (issueIds.length) {
            await Comment.deleteMany({ issue: { $in: issueIds } })
            await Issue.collection.deleteMany({ _id: { $in: issueIds } })
        }
        if (sprintIds.length) {
            await Sprint.deleteMany({ _id: { $in: sprintIds } })
        }

        await Project.findByIdAndDelete(project._id)

        return res.status(200).json({
            message: 'Project, sprints, issues, and comments deleted successfully',
        })
    } catch (error) {
        console.error('Unable to delete project:', error)
        return res.status(500).json({ message: 'Unable to delete project' })
    }
}

export { create, getProjects, deleteProject }