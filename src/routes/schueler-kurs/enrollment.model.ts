import mongoose, { Schema } from "mongoose";
import { Course } from "../kurse/course.model.js";
import { Student } from "../schueler/student.model.js";

const enrollmentSchema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: Student.modelName, required: true },
  courseId: { type: Schema.Types.ObjectId, ref: Course.modelName, required: true },
  grade: { type: Number, default: null },
  createdAt: { type: Date, default: Date.now },
});

// Pro Schüler und Kurs darf es nur eine Anmeldung geben.
enrollmentSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

export const Enrollment = mongoose.model(
  "Enrollment",
  enrollmentSchema,
  "students_courses",
);
