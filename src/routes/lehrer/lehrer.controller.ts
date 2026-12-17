import type { Request, Response } from "express";
import { supabase } from "../../db/supabase.js";
import { logger } from "../../utils/logger.js";

export const getLehrer = async (req: Request, res: Response) => {
  const { data, error } = await supabase.from("Lehrer").select("*");
  if (error) {
    logger.error("Fehler beim Laden der Lehrer", { error });
    res.status(500).json({
      message: "Lehrer konnten nicht geladen werden.",
      error: error.message,
    });
    return;
  }
  res.json(data);
};
