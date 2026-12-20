import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User, Course } from "./models/index.js";
import { connectDatabase } from "./config/database.js";
if (
  !process.env.ADMIN_EMAIL ||
  !process.env.ADMIN_PASSWORD ||
  !process.env.MONGODB_URI
)
  throw Error("Set ADMIN_EMAIL, ADMIN_PASSWORD and MONGODB_URI");
await connectDatabase();
await User.updateOne(
  { email: process.env.ADMIN_EMAIL.toLowerCase() },
  {
    $setOnInsert: {
      name: "Super Admin",
      email: process.env.ADMIN_EMAIL.toLowerCase(),
      passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12),
      role: "superadmin",
      status: "approved",
    },
  },
  { upsert: true },
);
if (!(await Course.countDocuments()))
  await Course.create({
    title: "Road Safety Fundamentals",
    description:
      "Learn essential traffic signs, safe driving habits and practical road safety examples.",
    translations: {
      mr: {
        title: "रस्ता सुरक्षा मूलतत्त्वे",
        description: "वाहतूक चिन्हे आणि सुरक्षित वाहनचालक पद्धती शिका.",
      },
      hi: {
        title: "सड़क सुरक्षा की मूल बातें",
        description: "यातायात संकेत और सुरक्षित ड्राइविंग सीखें।",
      },
    },
    sections: [
      {
        title: "Traffic signs",
        content:
          "Stop signs require a complete stop. Observe speed limit signs.",
      },
      {
        title: "Safe following distance",
        content:
          "Keep sufficient space from the vehicle ahead and adjust to conditions.",
      },
    ],
    questions: [
      {
        text: "What should you do at a STOP sign?",
        options: ["Accelerate", "Stop completely", "Ignore it"],
        correctIndex: 1,
      },
    ],
  });
console.log("Seed completed");
await mongoose.disconnect();
