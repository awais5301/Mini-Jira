import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    Tittle: {
      type: String,
      required: true,
    },
    subtittle: {
      type: String,
      required: true,
    },
    startDate: {
      type: Date,
      default: Date.now(),
    },
    endDate: {
      type: Date,
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref:'User',
    },
  },
  {
    timestamps: true,
  }
);


const project = mongoose.model("project" , projectSchema)


export default project