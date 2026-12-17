import { Router } from "express";
import { getKurse } from "./kurse/kurse.controller.js";
import { getLehrer } from "./lehrer/lehrer.controller.js";
import { getSchüler } from "./schüler/schüler.controller.js";
import { getSchülerKurs } from "./schüler_kurs/schüler-kurs.controller.js";

const router = Router();

router.get("/kurse", getKurse);
router.get("/lehrer", getLehrer);
router.get("/schueler", getSchüler);
router.get("/schueler_kurs", getSchülerKurs);

export default router;
