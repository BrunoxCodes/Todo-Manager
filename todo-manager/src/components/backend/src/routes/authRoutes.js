import express from "express";
import { userRegistration, userLogin, userLogout } from "../controllers/authController.js";

const authRoutes = express.Router();

authRoutes.post("/register", userRegistration);
authRoutes.post("/login", userLogin);
authRoutes.post("/logout", userLogout)

export default authRoutes;