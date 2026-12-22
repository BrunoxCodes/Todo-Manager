import jwt from "jsonwebtoken";
import { prisma } from "../db/connection.js";

export const authMiddleware = async (req, res, next) => {
  const token = req.cookies?.jwt || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.users.findUnique({ where: { id: decoded.id } });

    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    req.user = user; // attach the user to the request
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
};