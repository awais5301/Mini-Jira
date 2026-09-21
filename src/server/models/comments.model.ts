import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  comment: {
    type: String,
    required: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  issue: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Issue',
  },
}, {
  timestamps: true,
  },
);

const comments = mongoose.model("comment", commentSchema);

export default comments;