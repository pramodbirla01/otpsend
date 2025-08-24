import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();
const transporter = nodemailer.createTransport({
    host:process.env.SMTP_HOST,
    port:Number(process.env.SMTP_PORT),
    secure:false,
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    },
});

export async function sendMail(to:string, subject:string, html:string)
{
    await transporter.sendMail({
        from : `"${process.env.FROM_NAME}" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,    
    })
}
