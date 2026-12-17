import type { Request, Response } from "express";
import { supabase } from "../../db/supabase.js";
import { logger } from "../../utils/logger.js";

export const getKurse = async (req: Request, res: Response) => {
  const { data, error } = await supabase.from("Kurs").select("*");
  if (error) {
    logger.error("Fehler beim Laden der Kurse", { error });
    res.status(500).json({
      message: "Kurse konnten nicht geladen werden.",
      error: error.message,
    });
    return;
  }
  res.json(data);
};
