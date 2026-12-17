import type { Request, Response } from "express";
import { supabase } from "../../db/supabase.js";
import { logger } from "../../utils/logger.js";

export const getSchülerKurs = async (req: Request, res: Response) => {
  const { data, error } = await supabase.from("Schueler_Kurs").select("*");
  if (error) {
    logger.error("Fehler beim Laden der Schüler_Kurs", { error });
    res.status(500).json({
      message: "Schüler_Kurs konnten nicht geladen werden.",
      error: error.message,
    });
    return;
  }
  res.json(data);
};
