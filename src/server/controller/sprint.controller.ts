import sprint from "../models/sprint.models.js";
import type { Request, Response } from "express";
import Issue from "../models/issue.model.js";
import comments from "../models/comments.model.js";

const getSprints = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: 'User not authenticated',
      })
    }

    if (req.user.role === 'admin') {
      const data = await sprint.find()

      return res.status(200).json(data)
    }

    const issues = await Issue.find({
      assignee: req.user._id,
      sprint: { $ne: null },
    }).select('sprint')

    const sprintIds = issues
      .map((issue) => issue.sprint)
      .filter(Boolean)

    const data = await sprint.find({
      _id: { $in: sprintIds },
    })

    return res.status(200).json(data)
  } catch (error) {
    console.log(error)

    return res.status(500).json({
      message: 'unable to get sprints',
    })
  }
}

const getSprintById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    const data = await sprint.findById(id);

    if (!data) {
      return res.status(201).json({
        message: "can not find ",
      });
    }

    res.status(200).json(data);
  } catch (Error) {
    res.status(500).json({
      message: "unable to get by id",
    });
    console.log(Error);
  }
};

const createSprint = async (req: Request, res: Response) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({
        message: "restructed for user",
      });
    }

    const { name, startDate, enddate } = req.body;
    if (!name || !startDate || !enddate) {
      return res.status(403).json({
        message: "incomplete data",
      });
    }

    if (new Date(startDate) >= new Date(enddate)) {
      return res.status(400).json({
        message: "End date must be after start date",
      });
    }
    const resposnse = await sprint.create({
      name,
      startDate,
      enddate,
      createdBy: req.user._id,
    });

    res.status(201).json(resposnse);
  } catch (error) {
    res.status(500).json({
      message: "unable to create apu error ",
    });

    console.log(error);
  }
};

const getSprintIssues = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: 'User not authenticated',
      })
    }

    if (req.user.role === 'admin') {
      const issues = await Issue.find({
        sprint: req.params.id,
      })
        .populate('assignee', 'Username Email role Avatar')
        .populate('createdBy', 'Username Email role Avatar')

      return res.status(200).json(issues)
    }

    const issues = await Issue.find({
      sprint: req.params.id,
      assignee: req.user._id,
    })
      .populate('assignee', 'Username Email role Avatar')
      .populate('createdBy', 'Username Email role Avatar')

    return res.status(200).json(issues)
  } catch (error) {
    console.log(error)

    return res.status(500).json({
      message: 'unable to get sprint issues',
    })
  }
}


const deleteSprint = async (req: Request, res: Response) => {
  try {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({
        message: 'Only administrators can delete sprints',
      })
    }

    const id = req.params.id

    const existingSprint = await sprint.findById(id)

    if (!existingSprint) {
      return res.status(404).json({
        message: 'Sprint not found',
      })
    }

    const issues = await Issue.find({
      sprint: id,
    }).select('_id')

    const issueIds = issues.map((issue) => issue.id)

    await comments.deleteMany({
      issue: { $in: issueIds },
    })

    await Issue.deleteMany({
      sprint: id,
    })

    await sprint.findByIdAndDelete(id)

    return res.status(200).json({
      message: 'Sprint, issues and comments deleted successfully',
    })
  } catch (error) {
    console.log(error)

    return res.status(500).json({
      message: 'Unable to delete sprint',
    })
  }
}
export { getSprints, getSprintById, createSprint, getSprintIssues, deleteSprint };
