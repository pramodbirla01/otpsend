import { Request, Response } from "express";
import { generateSendOtp, verifyOtp } from "../services/otpService";

export const sendotp = async (req: Request, res: Response) => {
  try {
    const { email, name } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }
    await generateSendOtp(email, name);
    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const verifyotp = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ error: "Email and OTP are required" });
    }
    const isValid = await verifyOtp(email, otp);
    if (!isValid) {
      return res.status(400).json({ error: "Invalid OTP or expired" });
    }
    res.json({ message: "OTP verified successfully" });
  } catch (err) {
    console.error("verifyOtp error", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
