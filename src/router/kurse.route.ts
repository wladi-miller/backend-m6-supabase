import { Router } from "express";
import { supabase } from "../db/supabase.js";
import { logger } from "../utils/logger.js";

const router = Router();

// Routen für Kurse
router.get("/", async (req, res) => {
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
});

//Route für einen einzelnen Kurs nach ID
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    logger.warn("Fehler beim Laden der Kurse", { error: "Ungültige Kurs-ID" });
    res.status(400).json({ message: "Ungültige Kurs-ID." });
    return;
  }

  const { data, error } = await supabase
    .from("Kurs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      logger.warn("Fehler beim Laden der Kurse", { error });
      res.status(404).json({ message: "Kurs nicht gefunden." });
      return;
    }

    logger.error("Fehler beim Laden der Kurse", { error });
    res.status(500).json({
      message: "Kurs konnte nicht geladen werden.",
      error: error.message,
    });
    return;
  }

  res.json(data);
});

export default router;
