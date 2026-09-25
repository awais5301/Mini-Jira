import comments from "./comments.model.js";
import type { Request, Response } from "express";
import { Types } from "mongoose";

const getcomments = async (req: Request, res: Response) => {
  try {
    const issueId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id

    if (!issueId || !Types.ObjectId.isValid(issueId)) {
      return res.status(400).json({
        message: "valid issue id is required",
      })
    }

    const commentList = await comments
      .find({
        issue: new Types.ObjectId(issueId),
      })
      .populate("createdBy", "Username Email role Avatar")

    if (!commentList || commentList.length === 0) {
      return res.status(404).json({
        message: "no comments",
      })
    }

    return res.status(200).json(commentList)
  } catch (error) {
    console.log(error)

    return res.status(500).json({
      message: "unable to get comments",
    })
  }
}


const createComment = async (req: Request, res: Response) => {
    try{
        const {comment} = req.body
    const issueId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id

    if (!issueId) {
      return res.status(400).json({
        message: "issue id is required",
      })
    }

    const userId = req.user?._id
    if (!userId) {
      return res.status(401).json({
        message: "authentication is required",
      })
    }

        const createComment = await comments.create({
            comment,
            createdBy: new Types.ObjectId(String(userId)),
      issue: new Types.ObjectId(issueId),
        })


        res.status(201).json(createComment)
    }catch(error) {
        console.log(error)
         res.status(500).json({
            message: 'unable to create comment'
         })
    }
}


export { getcomments, createComment };