import "dotenv/config";
import dns from "dns";
import nodemailer from "nodemailer";

dns.setDefaultResultOrder("ipv4first");

const transport = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USERNAME,
    pass: process.env.EMAIL_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

transport.verify((error, success) => {
  if (error) {
    console.log("SMTP ERROR:", error);
  } else {
    console.log("SMTP READY:", success);
  }
});

const SendEmail = async (email: string) => {
  try {
    const OTP = Math.floor(100000 + Math.random() * 900000).toString();

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Email Verification</title>
      </head>

      <body style="margin:0; padding:0; background-color:#f5f5f5; font-family:Arial, sans-serif;">
        <div style="max-width:600px; margin:40px auto; background:#ffffff; padding:40px 30px; border-radius:10px;">

          <h2 style="text-align:center; color:#1677ff; margin-bottom:25px;">
            Verify Your Email
          </h2>

          <p style="font-size:16px; color:#333;">
            Hello,
          </p>

          <p style="font-size:16px; color:#333; line-height:1.6;">
            We received a request to verify your email address.
            Please use the following OTP to complete your verification:
          </p>

          <div style="
            text-align:center;
            margin:30px 0;
            padding:20px;
            background:#f0f5ff;
            border-radius:8px;
          ">
            <span style="
              font-size:32px;
              font-weight:bold;
              letter-spacing:8px;
              color:#1677ff;
            ">
              ${OTP}
            </span>
          </div>

          <p style="font-size:14px; color:#666; text-align:center;">
            This OTP is valid for 10 minutes.
          </p>

          <p style="font-size:14px; color:#666; line-height:1.5;">
            If you did not request this verification code, you can safely ignore
            this email.
          </p>

          <hr style="border:none; border-top:1px solid #eee; margin:30px 0;" />

          <p style="font-size:12px; color:#999; text-align:center;">
            This is an automated email. Please do not reply to this message.
          </p>

        </div>
      </body>
      </html>
    `;

    const info = await transport.sendMail({
      from: process.env.EMAIL_USERNAME,
      to: email,
      subject: "Email Verification",
      html: html,
      text: `Your email verification OTP is: ${OTP}`,
    });

    console.log("Email sent:", info.messageId);

    return OTP;
  } catch (error) {
    console.log("EMAIL ERROR:", error);
    return false;
  }
};

export { SendEmail };