import { Router } from "express";
import {
  sendOTP,
  verifyOTP,
} from "../auth/OTP.controller.js";

const router = Router();

router.post("/sendotp", sendOTP);
router.post("/verifyotp", verifyOTP);

export default router;