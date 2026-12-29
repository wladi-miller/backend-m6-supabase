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
import { getLehrer, getLehrerById } from "./lehrer/lehrer.controller.js";
import {
  getSchueler,
  getSchuelerById,
  createSchueler,
  updateSchueler,
  deleteSchueler,
  getStudentsFromMongoDB,
  createStudentInMongoDB,
  updateStudentInMongoDB,
  deleteStudentFromMongoDB,
} from "./schueler/schueler.controller.js";
import {
  getSchuelerKurse,
  addSchuelerToKurs,
  updateSchuelerToKurs,
  getEnrollments,
  getStudentWithCourses,
  createEnrollment,
  updateEnrollmentGrade,
  deleteEnrollment,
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
router.get("/schueler/mongodb", getStudentsFromMongoDB);
router.get("/schueler/:id", getSchuelerById);
router.post("/schueler", json(), createSchueler);
router.post("/schueler/mongodb", json(), createStudentInMongoDB);
router.put("/schueler/mongodb/:id", json(), updateStudentInMongoDB);
router.put("/schueler/:id", json(), updateSchueler);
router.delete("/schueler/mongodb/:id", deleteStudentFromMongoDB);
router.delete("/schueler/:id", json(), deleteSchueler);

// MongoDB – Kurszuordnungen
router.get("/schueler-kurs/mongodb", getEnrollments);
router.get("/schueler-kurs/mongodb/:studentId", getStudentWithCourses);
router.post("/schueler-kurs/mongodb", json(), createEnrollment);
router.put(
  "/schueler-kurs/mongodb/:studentId/:courseId",
  json(),
  updateEnrollmentGrade,
);
router.delete("/schueler-kurs/mongodb/:studentId/:courseId", deleteEnrollment);

// Supabase – Kurszuordnungen
router.get("/schueler-kurs", getSchuelerKurse);
router.get("/schueler-kurs/kursnummer/:kursnummer", getSchuelerKurse);
router.post("/schueler-kurs", json(), addSchuelerToKurs);
router.put(
  "/schueler-kurs/:schuelerId/:kursnummer",
  json(),
  updateSchuelerToKurs,
);

export default router;
