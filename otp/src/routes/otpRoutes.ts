import { Router } from "express";
import { sendotp, verifyotp } from "../controllers/otpController";

const otpRouter = Router();

otpRouter.post("/send-otp",sendotp);
otpRouter.post("/verify-otp",verifyotp);

export default otpRouter;

