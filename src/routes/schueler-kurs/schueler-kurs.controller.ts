import type { Request, Response } from "express";
import { supabase } from "../../db/supabase.js";
import { getRange, requireId } from "../../utils/validation.js";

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
