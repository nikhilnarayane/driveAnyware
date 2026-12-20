import mongoose from "mongoose";

const { Schema, model } = mongoose;

export const Course = model(
  "Course",
  new Schema(
    {
      title: { type: String, required: true },
      description: String,
      translations: Schema.Types.Mixed,
      sections: [
        { title: String, content: String, translations: Schema.Types.Mixed },
      ],
      questions: [
        {
          text: String,
          options: [String],
          correctIndex: Number,
          translations: Schema.Types.Mixed,
        },
      ],
      published: { type: Boolean, default: true },
    },
    { timestamps: true },
  ),
);
