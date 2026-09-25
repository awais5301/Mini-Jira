import { Router } from "express";
import {  signin, signup } from './auth.controller.js'
import {
  forgotPassSendOtp,
  verifyForgotOTP,
  resetPassword,
  changePassword,
} from "./OTP.controller.js";
import authtoken from "../../middleware/auth.middleware.js";
const router = Router();

router.post('/signup' , signup);
router.post('/signin' , signin);

router.post("/forgot-password", forgotPassSendOtp);
router.post("/verify-forgot-otp", verifyForgotOTP);
router.post("/reset-password", resetPassword);
router.put("/changepass", authtoken, changePassword)


export default router;