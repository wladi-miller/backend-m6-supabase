import type { RequestHandler } from "express";
import { createUserClient, supabase } from "../db/supabase.js";

declare module "express-serve-static-core" {
  interface Locals {
    supabase: typeof supabase;
  }
}

export const requireStudentAccess: RequestHandler = async (req, res, next) => {
  const token = /^Bearer (\S+)$/i.exec(req.get("authorization") ?? "")?.[1];
  if (!token) {
    res.status(401).json({ message: "Anmeldung erforderlich." });
    return;
  }

  const { data, error } = await supabase.auth.getUser(token);
  if (error && (!error.status || error.status >= 500)) throw error;
  if (error || !data.user) {
    res.status(401).json({ message: "Ungültige Anmeldung." });
    return;
  }
  if (data.user.app_metadata.can_read_students !== true) {
    res.status(403).json({ message: "Keine Leseberechtigung." });
    return;
  }

  // Der Benutzer bleibt auch für die Datenbankrichtlinien erkennbar.
  res.locals.supabase = createUserClient(token);
  next();
};
