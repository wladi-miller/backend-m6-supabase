import type { Request, Response } from "express";
import { supabase } from "../../db/supabase.js";
import { getRange, requireId } from "../../utils/validation.js";

// Bis zur Umbenennung der Spalte liefert der Alias den richtigen API-Namen.
const columns = "id, Vorname:Vornmae, Nachname";

export async function getLehrer(req: Request, res: Response) {
  const { from, to } = getRange(req.query);
  const { data, error } = await supabase
    .from("Lehrer")
    .select(columns)
    .order("id")
    .range(from, to);

  if (error) throw error;
  res.json(data);
}

export async function getLehrerById(req: Request, res: Response) {
  const id = requireId(req.params.id, "Lehrer-ID");
  const { data, error } = await supabase
    .from("Lehrer")
    .select(columns)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    res.status(404).json({ message: "Lehrer nicht gefunden." });
    return;
  }
  res.json(data);
}
