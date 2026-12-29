import mongoose, { Schema } from "mongoose";

const studentSchema = new Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
});

export const Student = mongoose.model("Student", studentSchema);
