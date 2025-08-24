import redis from "../utils/redisClient";
import { sendMail } from "./mailer";
import { renderOtpEmail } from "../utils/emailTemplate";

function generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function generateSendOtp(email: string, name?: string) {
    const otp = generateOTP();
    // store otp for 5 minutes
    await redis.set(`otp:${email}`, otp, 'EX', 300);

    // Render MJML template
    const html = await renderOtpEmail({
        otp,
        name,
        appName: process.env.FROM_NAME || "OTP Service",
        supportEmail: process.env.EMAIL_USER || "support@example.com"
    });

    await sendMail(email, "Your OTP Code", html);
}

export async function verifyOtp(email:string, otp:string): Promise<boolean>
{
    const storedOtp = await redis.get(`otp:${email}`);
    if (!storedOtp || storedOtp!==otp) {
        return false;
    }
    //delete otp once uses
    await redis.del(`otp:${email}`);

    return true;
}