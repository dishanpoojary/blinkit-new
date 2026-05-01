const { Resend } = require("resend");

// Assuming RESEND_API_KEY is available in .env
const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async ({ to, subject, html }) => {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.warn("RESEND_API_KEY is not defined. Skipping email sending.");
      return;
    }

    const { data, error } = await resend.emails.send({
      from: "Blinkit Clone <onboarding@resend.dev>", // Replace with your verified domain if available
      to: [to],
      subject: subject,
      html: html,
    });

    if (error) {
      console.error("Error sending email via Resend:", error);
    } else {
      console.log("Email sent successfully:", data);
    }
  } catch (err) {
    console.error("Email service exception:", err.message);
  }
};

module.exports = { sendEmail };
