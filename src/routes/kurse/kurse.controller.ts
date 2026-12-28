import type { Request, Response } from "express";
import { isObjectIdOrHexString } from "mongoose";
import { supabase } from "../../db/supabase.js";
import { Course } from "./course.model.js";
import { getRange, InputError, requireId } from "../../utils/validation.js";
import type { TablesInsert, TablesUpdate } from "../../types/database.types.js";

const columns = "id, Kursname, LehrerID";

export async function getKurse(req: Request, res: Response) {
  const { from, to } = getRange(req.query);
  const { data, error } = await supabase
    .from("Kurs")
    .select(columns)
    .order("id")
    .range(from, to);

  if (error) throw error;
  res.json(data);
}

export async function getKursById(req: Request, res: Response) {
  const id = requireId(req.params.id, "Kurs-ID");
  const { data, error } = await supabase
    .from("Kurs")
    .select(columns)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    res.status(404).json({ message: "Kurs nicht gefunden." });
    return;
  }
  res.json(data);
}

export async function createKurs(req: Request, res: Response) {
  const { Kursname: KursnameRaw, LehrerID } = req.body;

  if (typeof KursnameRaw !== "string") {
    res.status(400).json({ message: "Kursname ist erforderlich." });
    return;
  }

  const Kursname = KursnameRaw.trim();

  if (Kursname === "") {
    res.status(400).json({ message: "Kursname darf nicht leer sein." });
    return;
  }

  const newKurs: TablesInsert<"Kurs"> = { Kursname, LehrerID };

  const { data, error } = await supabase
    .from("Kurs")
    .insert(newKurs)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw error;
  }
  res.status(201).json(data);
}

export async function updateKurs(req: Request, res: Response) {
  const { Kursname: KursnameRaw, LehrerID } = req.body;

  if (typeof KursnameRaw !== "string") {
    res.status(400).json({ message: "Kursname ist erforderlich." });
    return;
  }

  const Kursname = KursnameRaw.trim();

  if (Kursname === "") {
    res.status(400).json({ message: "Kursname darf nicht leer sein." });
    return;
  }

  const newKurs: TablesUpdate<"Kurs"> = { Kursname, LehrerID };

  const { data, error } = await supabase
    .from("Kurs")
    .update(newKurs)
    .eq("id", requireId(req.params.id, "Kurs-ID"))
    .select()
    .single();

  if (error) {
    console.error(error);
    throw error;
  }
  res.status(200).json(data);
}

export async function deleteKurs(req: Request, res: Response) {
  const id = requireId(req.params.id, "Kurs-ID");
  const { data, error } = await supabase
    .from("Kurs")
    .delete()
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    res.status(404).json({ message: "Kurs nicht gefunden." });
    return;
  }
  res.status(200).json(data);
}

function requireCourseName(name: unknown): string {
  if (typeof name !== "string" || name.trim() === "") {
    throw new InputError("Kursname ist erforderlich.");
  }
  return name.trim();
}

function requireMongoCourseId(id: unknown): string {
  if (typeof id !== "string" || !isObjectIdOrHexString(id)) {
    throw new InputError("Ungültige MongoDB-Kurs-ID.");
  }
  return id;
}

export async function createCourseInMongoDB(req: Request, res: Response) {
  const name = requireCourseName(req.body?.name);

  try {
    const course = new Course({ name });
    const savedCourse = await course.save();
    res.status(201).json(savedCourse);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fehler beim Erstellen des Kurses." });
  }
}

export async function getCoursesFromMongoDB(_req: Request, res: Response) {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fehler beim Abrufen der Kurse." });
  }
}

export async function updateCourseInMongoDB(req: Request, res: Response) {
  const id = requireMongoCourseId(req.params.id);
  const name = requireCourseName(req.body?.name);
  const course = await Course.findByIdAndUpdate(
    id,
    { name },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!course) {
    res.status(404).json({ message: "Kurs nicht gefunden." });
    return;
  }
  res.json(course);
}

export async function deleteCourseFromMongoDB(req: Request, res: Response) {
  const id = requireMongoCourseId(req.params.id);
  const course = await Course.findByIdAndDelete(id);

  if (!course) {
    res.status(404).json({ message: "Kurs nicht gefunden." });
    return;
  }
  res.json(course);
}
