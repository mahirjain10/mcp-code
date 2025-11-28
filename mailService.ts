import nodemailer, { Transporter, SendMailOptions } from "nodemailer";

const transporter: Transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "abc@gmail.com", //hardcoded as of now
    pass: "xxxx xxxx xxxx", //hardcoded as of now
  },
});

export const verifyTransporter = async () => {
  try {
    await transporter.verify();
    console.error("mail transporter ready");
  } catch (err) {
    console.error("mail transporter verification failed");
    console.error(err);
    throw err;
  }
};
export const sendEmail = async (
  to: string,
  subject: string,
  text: string
): Promise<void> => {
  try {
    const mailOptions: SendMailOptions = {
      from: `"Mailer" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
    };

    console.error("sending mail to:", to);

    const info = await transporter.sendMail(mailOptions);

    console.error("mail sent, messageId:", info.messageId);
  } catch (err) {
    console.error("mail send failed");
    console.error(err);
    throw err;
  }
};
