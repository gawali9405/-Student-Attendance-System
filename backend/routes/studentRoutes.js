import express from "express";
import { createStudent, getStudents, updateAttendance, deleteStudent } from "../controllers/studentController.js";

const router = express.Router();

router.post("/", createStudent);
router.get("/", getStudents);
router.put("/:id/attendance", updateAttendance);
router.delete("/:id", deleteStudent);

export default router;