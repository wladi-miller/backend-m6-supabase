import mongoose, { Schema } from "mongoose";

const courseSchema = new Schema({
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const Course = mongoose.model("Course", courseSchema);
