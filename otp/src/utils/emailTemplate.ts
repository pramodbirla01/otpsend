import mjml2html from "mjml";
import ejs from "ejs";
import fs from "fs";
import path from "path";

export async function renderOtpEmail({
  otp,
  name,
  appName = "OTP Service",
  supportEmail = "support@example.com",
  verifyUrl = "",
  helpUrl = ""
}: {
  otp: string;
  name?: string;
  appName?: string;
  supportEmail?: string;
  verifyUrl?: string;
  helpUrl?: string;
}): Promise<string> {
  const templatePath = path.join(__dirname, "../template/otpEmail.mjml");
  const mjmlTemplate = fs.readFileSync(templatePath, "utf-8");
  const mjmlWithVars = ejs.render(mjmlTemplate, {
    otp,
    name,
    appName,
    supportEmail,
    verifyUrl,
    helpUrl
  });
  const { html } = mjml2html(mjmlWithVars);
  return html;
}
