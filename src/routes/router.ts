import { requireStudentAccess } from "../middleware/student-access.js";
import { Router } from "express";
import { getKurse, getKursById } from "./kurse/kurse.controller.js";
import { getLehrer, getLehrerById } from "./lehrer/lehrer.controller.js";
import {
  getSchueler,
  getSchuelerById,
} from "./schueler/schueler.controller.js";
import { getSchuelerKurse } from "./schueler-kurs/schueler-kurs.controller.js";

const router = Router();

router.get("/kurse", getKurse);
router.get("/kurse/:id", getKursById);

router.get("/lehrer", getLehrer);
router.get("/lehrer/:id", getLehrerById);

router.use(["/schueler", "/schueler-kurs"], requireStudentAccess);
router.get("/schueler", getSchueler);
router.get("/schueler/:id", getSchuelerById);

router.get("/schueler-kurs", getSchuelerKurse);
router.get("/schueler-kurs/kursnummer/:kursnummer", getSchuelerKurse);

export default router;
