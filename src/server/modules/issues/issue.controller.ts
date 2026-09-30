import mongoose from 'mongoose'
import type { Request, Response } from 'express'

import Issue from './issue.model.js'
import comments from '../comments/comments.model.js'


const getIssue = async (
  req: Request,
  res: Response
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: 'User not authenticated',
      })
    }

    const filter =
      req.user.role === 'admin'
        ? {}
        : {
            assignee: req.user._id,
          }

    const issues = await Issue.find(filter)
      .populate(
        'assignee',
        'Username Email role Avatar'
      )
      .populate(
        'createdBy',
        'Username Email role Avatar'
      )
      .populate({
  path: 'sprint',
  select: 'name startDate enddate status project',
  populate: {
    path: 'project',
    select: 'Tittle subtittle',
  },
})
      .sort({ createdAt: -1 })

    return res.status(200).json(issues)
  } catch (error) {
    console.log('GET ISSUES ERROR:', error)

    return res.status(500).json({
      message: 'Unable to get issues',
    })
  }
}


const getIssueById = async (
  req: Request,
  res: Response
) => {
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

    const issue = await Issue.findById(id)
      .populate(
        'assignee',
        'Username Email role Avatar'
      )
      .populate(
        'createdBy',
        'Username Email role Avatar'
      )
      .populate(
        'sprint',
        'name startDate enddate status'
      )

    if (!issue) {
      return res.status(404).json({
        message: 'Issue not found',
      })
    }

    return res.status(200).json(issue)

  } catch (error) {

    console.log('GET ISSUE ERROR:', error)

    return res.status(500).json({
      message: 'Unable to get issue',
    })
  }
}


const searchIssue = async (
  req: Request,
  res: Response
) => {
  try {

    const search = String(req.query.q ?? '').trim()

    if (!search) {
      return res.status(200).json([])
    }

    const issues = await Issue.find({
      $or: [
        {
          title: {
            $regex: search,
            $options: 'i',
          },
        },
        {
          description: {
            $regex: search,
            $options: 'i',
          },
        },
        {
          key: {
            $regex: search,
            $options: 'i',
          },
        },
      ],
    })
      .populate(
        'assignee',
        'Username Email role Avatar'
      )
      .populate(
        'createdBy',
        'Username Email role Avatar'
      )
      .populate(
        'sprint',
        'name startDate enddate status'
      )
      .sort({ createdAt: -1 })

    return res.status(200).json(issues)

  } catch (error) {

    console.log('SEARCH ISSUE ERROR:', error)

    return res.status(500).json({
      message: 'Unable to search issues',
    })
  }
}



const createIssue = async (
  req: Request,
  res: Response
) => {
  try {

    if (!req.user) {
      return res.status(401).json({
        message: 'User not authenticated',
      })
    }

    console.log('CREATE ISSUE BODY:', req.body)
    console.log('CREATE ISSUE USER:', req.user)



    const existingIssues = await Issue.find(
      {
        key: /^BOARD-\d+$/,
      },
      {
        key: 1,
      }
    ).lean()

    let nextNumber = 1

    for (const issue of existingIssues) {

      const number = Number(
        issue.key.split('-')[1]
      )

      if (
        Number.isFinite(number) &&
        number >= nextNumber
      ) {
        nextNumber = number + 1
      }
    }


    const key =
      `BOARD-${String(nextNumber).padStart(3, '0')}`


    console.log('NEW ISSUE KEY:', key)


    const assignee =
      req.body.assignee === 'unassigned'
        ? null
        : req.body.assignee ?? null


    const issue = await Issue.create({

      title: req.body.title,

      description: req.body.description,

      status: req.body.status ?? 'To Do',

      type: req.body.type,

      storyPoints:
        Number.isFinite(Number(req.body.storyPoints))
          ? Number(req.body.storyPoints)
          : 5,

      priority: req.body.priority,

      assignee,

      epic: req.body.epic,

      sprint: req.body.sprint ?? null,

      key,

      createdBy: req.user._id,

      startDate: new Date(),

      endDate: null,
    })


    const populatedIssue =
      await Issue.findById(issue._id)
        .populate(
          'assignee',
          'Username Email role Avatar'
        )
        .populate(
          'createdBy',
          'Username Email role Avatar'
        )
        .populate(
          'sprint',
          'name startDate enddate status'
        )


    console.log(
      'ISSUE CREATED:',
      populatedIssue
    )


    return res.status(201).json(
      populatedIssue
    )

  } catch (error) {

    console.log(
      'CREATE ISSUE ERROR:',
      error
    )

    return res.status(500).json({
      message: 'Unable to create',
    })
  }
}


const updateIssue = async (
  req: Request,
  res: Response
) => {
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



    const existingIssue =
      await Issue.findById(id)


    if (!existingIssue) {
      return res.status(404).json({
        message: 'Issue not found',
      })
    }


    const update = {
      ...req.body,
    }



    delete update.startDate
    delete update.endDate


     if (
      update.assignee === 'unassigned'
    ) {
      update.assignee = null
    }

    if (
      update.status === 'Done' &&
      existingIssue.status !== 'Done' &&
      !existingIssue.endDate
    ) {

      update.endDate = new Date()
    }

    if (
      update.status !== undefined &&
      update.status !== 'Done'
    ) {

      update.endDate = null
    }

    const updatedIssue =
      await Issue.findByIdAndUpdate(
        id,
        update,
        {
          new: true,
          runValidators: true,
        }
      )
        .populate(
          'assignee',
          'Username Email role Avatar'
        )
        .populate(
          'createdBy',
          'Username Email role Avatar'
        )
        .populate(
          'sprint',
          'name startDate enddate status'
        )


    return res.status(200).json({
      message: 'Edited',
      issue: updatedIssue,
    })

  } catch (error) {

    console.log(
      'UPDATE ISSUE ERROR:',
      error
    )

    return res.status(500).json({
      message: 'Unable to edit/update',
    })
  }
}


const updateIssueStatus = async (
  req: Request,
  res: Response
) => {
  try {

    const id = req.params.id

    const { status } = req.body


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


    const existingIssue =
      await Issue.findById(id)


    if (!existingIssue) {
      return res.status(404).json({
        message: 'Issue not found',
      })
    }


    const updateData: {
      status: string
      endDate?: Date | null
    } = {
      status,
    }

    if (
      status === 'Done' &&
      existingIssue.status !== 'Done'
    ) {

      updateData.endDate = new Date()
    }

    if (
      status !== 'Done'
    ) {

      updateData.endDate = null
    }


    const updatedIssue =
      await Issue.findByIdAndUpdate(
        id,
        updateData,
        {
          new: true,
          runValidators: true,
        }
      )
        .populate(
          'assignee',
          'Username Email role Avatar'
        )
        .populate(
          'createdBy',
          'Username Email role Avatar'
        )
        .populate(
          'sprint',
          'name startDate enddate status'
        )


    return res.status(200).json({
      message: 'Status updated',
      issue: updatedIssue,
    })

  } catch (error) {

    console.log(
      'UPDATE STATUS ERROR:',
      error
    )

    return res.status(500).json({
      message: 'Unable to update status',
    })
  }
}


const deleteissue = async (
  req: Request,
  res: Response
) => {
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


    const issue =
      await Issue.findById(id)


    if (!issue) {
      return res.status(404).json({
        message: 'Issue not found',
      })
    }



    await comments.deleteMany({
      issue: id,
    })

    await Issue.findByIdAndDelete(id)


    return res.status(200).json({
      message: 'Issue deleted successfully',
    })

  } catch (error) {

    console.log(
      'DELETE ISSUE ERROR:',
      error
    )

    return res.status(500).json({
      message: 'Unable to delete issue',
    })
  }
}

export {
  getIssue,
  getIssueById,
  searchIssue,
  createIssue,
  updateIssue,
  updateIssueStatus,
  deleteissue,
}