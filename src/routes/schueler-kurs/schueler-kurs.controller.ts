import type { Request, Response } from "express";
import { supabase } from "../../db/supabase.js";
import { getRange, requireId } from "../../utils/validation.js";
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
