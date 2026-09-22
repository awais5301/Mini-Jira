import mongoose from "mongoose";


const SprintSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
    },
    startDate: {
        type: Date,
        required: true,
    },
    enddate: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ['Planned', 'Active', 'Completed'],
      default: 'Planned',
    },
    createdBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    
}, {
    timestamps: true
});


const sprint = mongoose.model("Sprint", SprintSchema);
export default sprint
