import { json, Router } from "express";
import {
  createKurs,
  getKurse,
  getKursById,
  updateKurs,
  deleteKurs,
  createCourseInMongoDB,
  getCoursesFromMongoDB,
  updateCourseInMongoDB,
  deleteCourseFromMongoDB,
} from "./kurse/kurse.controller.js";
import { updateSchuelerToKurs } from "./schueler-kurs/schueler-kurs.controller.js";
import { getLehrer, getLehrerById } from "./lehrer/lehrer.controller.js";
import {
  getSchueler,
  getSchuelerById,
  createSchueler,
  updateSchueler,
  deleteSchueler,
} from "./schueler/schueler.controller.js";
import {
  getSchuelerKurse,
  addSchuelerToKurs,
} from "./schueler-kurs/schueler-kurs.controller.js";

const router = Router();

router.get("/kurse", getKurse);
router.get("/kurse/mongodb", getCoursesFromMongoDB);
router.get("/kurse/:id", getKursById);

router.post("/kurse", json(), createKurs);
router.post("/kurse/mongodb", json(), createCourseInMongoDB);
router.put("/kurse/mongodb/:id", json(), updateCourseInMongoDB);
router.put("/kurse/:id", json(), updateKurs);
router.delete("/kurse/mongodb/:id", deleteCourseFromMongoDB);
router.delete("/kurse/:id", json(), deleteKurs);

router.get("/lehrer", getLehrer);
router.get("/lehrer/:id", getLehrerById);

router.get("/schueler", getSchueler);
router.get("/schueler/:id", getSchuelerById);
router.post("/schueler", json(), createSchueler);
router.put("/schueler/:id", json(), updateSchueler);
router.delete("/schueler/:id", json(), deleteSchueler);

router.get("/schueler-kurs", getSchuelerKurse);
router.get("/schueler-kurs/kursnummer/:kursnummer", getSchuelerKurse);
router.post("/schueler-kurs", json(), addSchuelerToKurs);
router.put(
  "/schueler-kurs/:schuelerId/:kursnummer",
  json(),
  updateSchuelerToKurs,
);

export default router;
