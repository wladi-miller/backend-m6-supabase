import type { Request, Response } from "express";
import { supabase } from "../../db/supabase.js";
import { getRange, InputError, requireId } from "../../utils/validation.js";
import { isObjectIdOrHexString, model, Schema } from "mongoose";
import { Student } from "../schueler/student.model.js";
import { Course } from "../kurse/course.model.js";
import type { TablesInsert, TablesUpdate } from "../../types/database.types.js";

export async function getSchuelerKurse(req: Request, res: Response) {
  const { from, to } = getRange(req.query);
  const query = supabase
    .from("Schueler_Kurs")
    .select("Kursnummer, SchülerID, Note")
    .order("Kursnummer")
    .order("SchülerID")
    .range(from, to);

  if (req.params.kursnummer !== undefined) {
    query.eq("Kursnummer", requireId(req.params.kursnummer, "Kursnummer"));
  }

  const { data, error } = await query;
  if (error) throw error;
  res.json(data);
}

export async function addSchuelerToKurs(req: Request, res: Response) {
  const { Kursnummer, SchülerID, Note } = req.body;

  if (typeof Kursnummer !== "number") {
    res.status(400).json({ message: "Kursnummer ist erforderlich." });
    return;
  }

  if (typeof SchülerID !== "number") {
    res.status(400).json({ message: "SchülerID ist erforderlich." });
    return;
  }

  const newSchuelerKurs: TablesInsert<"Schueler_Kurs"> = {
    Kursnummer,
    SchülerID,
    Note,
  };

  const { data, error } = await supabase
    .from("Schueler_Kurs")
    .insert(newSchuelerKurs)
    .select()
    .single();

  if (error) throw error;
  res.status(201).json(data);
}

export async function updateSchuelerToKurs(req: Request, res: Response) {
  const { schuelerId, kursnummer } = req.params;
  const { Note } = req.body;

  const updatedSchuelerToKurs: TablesUpdate<"Schueler_Kurs"> = {
    Note,
  };

  const { data, error } = await supabase
    .from("Schueler_Kurs")
    .update(updatedSchuelerToKurs)
    .eq("SchülerID", requireId(schuelerId, "SchülerID"))
    .eq("Kursnummer", requireId(kursnummer, "Kursnummer"))
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    res.status(404).json({ message: "Schüler-Kurs-Zuordnung nicht gefunden." });
    return;
  }
  res.json(data);
}

// MongoDB: Die Note gehört zur Kombination aus Schüler und Kurs.
const enrollmentSchema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: Student.modelName, required: true },
  courseId: { type: Schema.Types.ObjectId, ref: Course.modelName, required: true },
  grade: { type: Number, default: null },
  createdAt: { type: Date, default: Date.now },
});

enrollmentSchema.index({ studentId: 1, courseId: 1 }, { unique: true });
const Enrollment = model("Enrollment", enrollmentSchema, "students_courses");

function requireObjectId(value: unknown, label: string): string {
  if (typeof value !== "string" || !isObjectIdOrHexString(value)) {
    throw new InputError(`Ungültige ${label}.`);
  }
  return value;
}

function enrollmentIds(input: { studentId?: unknown; courseId?: unknown }) {
  return {
    studentId: requireObjectId(input.studentId, "Schüler-ID"),
    courseId: requireObjectId(input.courseId, "Kurs-ID"),
  };
}

function parseGrade(value: unknown): number | null {
  if (value === null) return null;
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new InputError("Die Note muss eine Zahl oder null sein.");
  }
  return value;
}

export async function getEnrollments(req: Request, res: Response) {
  const { from, to } = getRange(req.query);
  const filter = req.query.courseId === undefined
    ? {}
    : { courseId: requireObjectId(req.query.courseId, "Kurs-ID") };
  const enrollments = await Enrollment.find(filter)
    .sort({ _id: 1 })
    .skip(from)
    .limit(to - from + 1)
    .populate("studentId", "firstName lastName")
    .populate("courseId", "name");
  res.json(enrollments);
}

export async function getStudentWithCourses(req: Request, res: Response) {
  const studentId = requireObjectId(req.params.studentId, "Schüler-ID");
  const student = await Student.findById(studentId).select("firstName lastName").lean();
  if (!student) {
    res.status(404).json({ message: "Schüler nicht gefunden." });
    return;
  }

  const enrollments = await Enrollment.find({ studentId })
    .populate<{ courseId: { _id: unknown; name: string } | null }>("courseId", "name")
    .lean();
  const courses = enrollments.flatMap(({ courseId, grade }) =>
    courseId ? [{ ...courseId, grade }] : [],
  );
  res.json({ ...student, courses });
}

export async function createEnrollment(req: Request, res: Response) {
  const ids = enrollmentIds(req.body ?? {});
  const grade = parseGrade(req.body.grade ?? null);
  const [student, course] = await Promise.all([
    Student.exists({ _id: ids.studentId }),
    Course.exists({ _id: ids.courseId }),
  ]);
  if (!student || !course) {
    res.status(404).json({ message: "Schüler oder Kurs nicht gefunden." });
    return;
  }

  await Enrollment.init();
  try {
    const enrollment = await Enrollment.create({ ...ids, grade });
    res.status(201).json(enrollment);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === 11000) {
      res.status(409).json({ message: "Schüler ist bereits im Kurs." });
      return;
    }
    throw error;
  }
}

export async function updateEnrollmentGrade(req: Request, res: Response) {
  const ids = enrollmentIds(req.params);
  const grade = parseGrade(req.body?.grade);
  const enrollment = await Enrollment.findOneAndUpdate(
    ids,
    { grade },
    { returnDocument: "after", runValidators: true },
  );
  if (!enrollment) {
    res.status(404).json({ message: "Zuordnung nicht gefunden." });
    return;
  }
  res.json(enrollment);
}

export async function deleteEnrollment(req: Request, res: Response) {
  const enrollment = await Enrollment.findOneAndDelete(enrollmentIds(req.params));
  if (!enrollment) {
    res.status(404).json({ message: "Zuordnung nicht gefunden." });
    return;
  }
  res.json(enrollment);
}
