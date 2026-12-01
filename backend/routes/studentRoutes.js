import express from "express";

import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

const router = express.Router();


// GET ALL STUDENTS
router.get("/", getStudents);
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      students
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET STUDENT BY ID
router.get("/:id", getStudentById);

// ADD STUDENT
router.post("/", createStudent);

// UPDATE STUDENT
router.put("/:id", updateStudent);

// DELETE STUDENT
router.delete("/:id", deleteStudent);

export default router;