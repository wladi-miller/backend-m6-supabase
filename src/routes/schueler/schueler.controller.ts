import type { Request, Response } from "express";
import { supabase } from "../../db/supabase.js";
import { getRange, requireId } from "../../utils/validation.js";
import type { TablesInsert, TablesUpdate } from "../../types/database.types.js";

const columns = "id, Vorname, Nachname, Schueler_Kurs(Kurs(Kursname, id))";

export async function getSchueler(req: Request, res: Response) {
  const { from, to } = getRange(req.query);
  const { data, error } = await supabase
    .from("Schueler")
    .select(columns)
    .order("id")
    .range(from, to);

  if (error) throw error;
  res.json(data);
}

export async function getSchuelerById(req: Request, res: Response) {
  const id = requireId(req.params.id, "Schueler-ID");
  const { data, error } = await supabase
    .from("Schueler")
    .select(columns)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    res.status(404).json({ message: "Schueler nicht gefunden." });
    return;
  }
  res.json(data);
}

export async function createSchueler(req: Request, res: Response) {
  const { Vorname: VornameRaw, Nachname: NachnameRaw } = req.body;

  if (typeof VornameRaw !== "string") {
    res.status(400).json({ message: "Vorname ist erforderlich." });
    return;
  }

  if (typeof NachnameRaw !== "string") {
    res.status(400).json({ message: "Nachname ist erforderlich." });
    return;
  }

  const Vorname = VornameRaw.trim();
  const Nachname = NachnameRaw.trim();

  if (Vorname === "") {
    res.status(400).json({ message: "Vorname darf nicht leer sein." });
    return;
  }

  if (Nachname === "") {
    res.status(400).json({ message: "Nachname darf nicht leer sein." });
    return;
  }

  const newSchueler: TablesInsert<"Schueler"> = { Vorname, Nachname };

  const { data, error } = await supabase
    .from("Schueler")
    .insert(newSchueler)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw error;
  }
  res.status(201).json(data);
}

export async function updateSchueler(req: Request, res: Response) {
  const { Vorname: VornameRaw, Nachname: NachnameRaw } = req.body;

  if (typeof VornameRaw !== "string") {
    res.status(400).json({ message: "Vorname ist erforderlich." });
    return;
  }

  if (typeof NachnameRaw !== "string") {
    res.status(400).json({ message: "Nachname ist erforderlich." });
    return;
  }

  const Vorname = VornameRaw.trim();
  const Nachname = NachnameRaw.trim();

  if (Vorname === "") {
    res.status(400).json({ message: "Vorname darf nicht leer sein." });
    return;
  }

  if (Nachname === "") {
    res.status(400).json({ message: "Nachname darf nicht leer sein." });
    return;
  }

  const updatedSchueler: TablesUpdate<"Schueler"> = { Vorname, Nachname };

  const { data, error } = await supabase
    .from("Schueler")
    .update(updatedSchueler)
    .eq("id", requireId(req.params.id, "Schueler-ID"))
    .select()
    .single();

  if (error) {
    console.error(error);
    throw error;
  }
  res.status(200).json(data);
}

export async function deleteSchueler(req: Request, res: Response) {
  const id = requireId(req.params.id, "Schueler-ID");
  const { data, error } = await supabase
    .from("Schueler")
    .delete()
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    res.status(404).json({ message: "Schueler nicht gefunden." });
    return;
  }
  res.status(200).json(data);
}
