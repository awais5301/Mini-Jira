import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  key: {
    type: String,
    unique: true,
    required: true,
  },

  title: {
    type: String,
  },

  description: {
    type: String,
  },

  status: {
    type: String,
    enum: ["To Do", "In Progress", "In Review", "Done"],
  },

  type: {
    type: String,
    enum: ["Task", "Story", "Bug"],
  },

  storyPoints: {
    type: Number,
  },

  priority: {
    type: String,
    enum: ["Low", "Medium", "High"],
  },

  assignee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,
  },

  epic: {
    type: String,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  sprint: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sprint",
    default: null,
  },
});

const Issue = mongoose.model("Issue", issueSchema);

export default Issue;
