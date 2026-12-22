import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js"
import { createTaskSchema, updateTaskSchema } from "../validators/taskValidators.js";
import { createTask, getUniqueTask, getAllTasks, updateTask, deleteTask } from "../controllers/taskController.js";

const router = express.Router();
router.use(authMiddleware);

router.post("/create", validateRequest(createTaskSchema), createTask);
router.get("/getUnique/:id", getUniqueTask);
router.get("/getAll", getAllTasks);
router.put("/:id", validateRequest(updateTaskSchema), updateTask);
router.delete("/:id", deleteTask);

export default router;