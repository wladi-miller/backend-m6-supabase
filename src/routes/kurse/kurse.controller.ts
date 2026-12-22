import type { Request, Response } from "express";
import { supabase } from "../../db/supabase.js";
import { getRange, requireId } from "../../utils/validation.js";
import type { TablesInsert } from "../../types/database.types.js";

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
