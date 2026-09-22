
import mongoose from 'mongoose'
import comments from '../models/comments.model.js'
import Issue from '../models/issue.model.js'
import type { Request, Response } from 'express'

const searchIssue = async ( req:Request, res:Response ) => {
  try{
    const search = req.query.q as string

    if(!search || !search.trim()){
      return res.status(400).json({
        message: 'empty query'
      })
    }

    const issues = await Issue.find({
      $or: [
        {
          title:{
            $regex: search.trim(),
            $options: 'i',
          },

        },
        {
          description:{
            $regex: search.trim(),
            $options: 'i',
          },
        },
      ],
    })


    return res.status(200).json(issues)
   }catch(error){
    console.log(error)
    res.status(500).json({
      message: 'search error'
    })
  }
}
const createIssue = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: 'User not authenticated',
      })
    }

    const lastIssue = await Issue.findOne({
      key: /^BOARD-\d{3}$/,
    }).sort({ key: -1 })

    let nextNumber = 1

    if (lastIssue) {
      const lastNumber = Number(lastIssue.key.split('-')[1])
      nextNumber = lastNumber + 1
    }

    const key = `BOARD-${String(nextNumber).padStart(3, '0')}`

    const issue = await Issue.create({
      ...req.body,
      key,
      createdBy: req.user._id,
    })

    res.status(201).json(issue)
  } catch (error) {
    console.log(error)
    res.status(500).json({
      message: 'Unable to create',
    })
  }
}


const getIssue = async (req: Request, res: Response) => {
  try {
    console.log('USER:', req.user)

    if (!req.user) {
      return res.status(401).json({
        message: 'User not authenticated',
      })
    }

    let issues

    if (req.user.role === 'admin') {
      issues = await Issue.find()
    } else {
      issues = await Issue.find({
        assignee: req.user._id,
      })
    }

    console.log('FILTERED ISSUES:', issues)

    return res.status(200).json(issues)
  } catch (error) {
    console.log('GET ISSUES ERROR:', error)

    return res.status(500).json({
      message: 'Unable to read Issue',
    })
  }
}

const getIssueById = async (req: Request, res: Response) => {
  try{

    const issue = await Issue.findById(req.params.id).populate(
      'assignee',
      'Username Email role Avatar'
    ).populate('createdBy','Username Email role Avatar')

    if(!issue){
      return res.status(404).json({
        message: 'unable to find issue'
      })
    }

    return res.status(200).json(issue)

  }catch(error){
    res.status(500).json({
      message: 'nuable to get issue by id'
    })
    console.log(error)
  }
}

const updateIssue = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const update = req.body
        const updateissue = await Issue.findByIdAndUpdate(id, update, {
            new: true,
        });

        if (!updateissue) {
            return res.status(404).json({
                message: "To Do not found"
            })
        }


        res.status(200).json({
            message: 'Edited',
            issue: updateissue,
        })

        console.log(updateissue)
    } catch (error) {
        res.status(500).json({
            message: "Unable to edit/update"
        })
        console.log(error)
    }
}


const deleteissue = async (req: Request, res: Response) => {
  try {
    const id = req.params.id

    if (!id || Array.isArray(id)) {
      return res.status(400).json({
        message: 'Invalid issue id',
      })
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Invalid issue id',
      })
    }

    const deletedIssue = await Issue.findByIdAndDelete(id)

    if (!deletedIssue) {
      return res.status(404).json({
        message: 'Issue not found',
      })
    }

    await comments.deleteMany({
      issue: new mongoose.Types.ObjectId(id),
    })

    return res.status(200).json({
      message: 'Issue and comments deleted successfully',
      data: deletedIssue,
    })
  } catch (error) {
    console.log(error)

    return res.status(500).json({
      message: 'Unable to delete issue',
    })
  }
}

export { getIssueById, createIssue, getIssue, updateIssue ,deleteissue, searchIssue};