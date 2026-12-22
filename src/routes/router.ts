import { json, Router } from "express";
import { createKurs, getKurse, getKursById } from "./kurse/kurse.controller.js";
import { getLehrer, getLehrerById } from "./lehrer/lehrer.controller.js";
import {
  getSchueler,
  getSchuelerById,
} from "./schueler/schueler.controller.js";
import { getSchuelerKurse } from "./schueler-kurs/schueler-kurs.controller.js";

const router = Router();

router.get("/kurse", getKurse);
router.get("/kurse/:id", getKursById);
router.post("/kurse", json(), createKurs);

router.get("/lehrer", getLehrer);
router.get("/lehrer/:id", getLehrerById);

router.get("/schueler", getSchueler);
router.get("/schueler/:id", getSchuelerById);

router.get("/schueler-kurs", getSchuelerKurse);
router.get("/schueler-kurs/kursnummer/:kursnummer", getSchuelerKurse);

export default router;
