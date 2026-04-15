import axios from "axios";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// ✅ Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_ADDRESS,
    pass: process.env.GMAIL_PASSKEY,
  },
});

// ✅ Send Telegram message
async function sendTelegramMessage(token, chat_id, message) {
  try {
    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    const res = await axios.post(url, {
      chat_id,
      text: message,
    });

    return res.data.ok;
  } catch (error) {
    console.error("Telegram Error:", error.response?.data || error.message);
    return false;
  }
}

// ✅ Email Template
const generateEmailTemplate = (name, email, userMessage) => `
  <div style="font-family: Arial; padding: 20px;">
    <h2 style="color:#007BFF;">New Message Received</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Message:</strong></p>
    <blockquote>${userMessage}</blockquote>
  </div>
`;

// ✅ Send Email
async function sendEmail(payload) {
  const { name, email, message } = payload;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_ADDRESS,
      to: process.env.EMAIL_ADDRESS,
      subject: `New message from ${name}`,
      text: message,
      html: generateEmailTemplate(name, email, message),
      replyTo: email,
    });

    return true;
  } catch (error) {
    console.error("Email Error:", error.message);
    return false;
  }
}

// ✅ MAIN API FUNCTION
export async function POST(request) {
  try {
    const payload = await request.json();
    const { name, email, message } = payload;

    // 🔐 Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    // 🔐 Validate ENV
    if (!process.env.EMAIL_ADDRESS || !process.env.GMAIL_PASSKEY) {
      return NextResponse.json(
        { success: false, message: "Email config missing" },
        { status: 500 }
      );
    }

    const textMessage = `
New message from ${name}

Email: ${email}

Message:
${message}
`;

    // ✅ Send Email
    const emailSuccess = await sendEmail(payload);

    // ✅ Telegram (optional)
    let telegramSuccess = true;

    if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
      telegramSuccess = await sendTelegramMessage(
        process.env.TELEGRAM_BOT_TOKEN,
        process.env.TELEGRAM_CHAT_ID,
        textMessage
      );
    }

    if (emailSuccess) {
      return NextResponse.json(
        {
          success: true,
          message: "Message sent successfully!",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send message",
      },
      { status: 500 }
    );
  } catch (error) {
    console.error("API Error:", error.message);

    return NextResponse.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 }
    );
  }
}