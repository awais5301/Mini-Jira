
import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    Username: {
        type: String,
        required: [true, 'username is required'],
        unique: true,
        trim: true,
        lowercase: true
    },

    Email: {
        type: String,
        required: [true, 'email is required'],
        unique: true,
        trim: true,
        lowercase: true
    },
    Password: {
        type: String,
        required: [true, 'Password is Required']
    },
    Avatar: {
        type: String,
        default: ''
    },
    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user',
    },
     verificationOtp: {
    type: String,
  },

  verificationOtpExpires: {
    type: Date,
  },

  isVerified: {
    type: Boolean,
    default: false,
  },passwordResetOtp: {
  type: String,
},

passwordResetOtpExpires: {
  type: Date,
},

passwordResetVerified: {
  type: Boolean,
  default: false,
},
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema)


export default User;