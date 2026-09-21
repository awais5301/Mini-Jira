import comments from "../models/comments.model.js";
import type { Request, Response } from "express";

const getcomments = async (req: Request, res: Response) => {
  try {
    const commentList = await comments
      .find({
        issue: req.params.id,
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
        const createComment = await comments.create({
            comment,
            createdBy: req.user?._id,
            issue: req.params.id,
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