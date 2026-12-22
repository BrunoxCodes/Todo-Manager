import bcrypt from "bcryptjs";
import { prisma } from "../db/connection.js";
import { generateToken } from "../utils/getToken.js";

export const userRegistration = async(req, res) => {
    const { username, email, password } = req.body;
    try {
        const isUserInTable = await prisma.users.findFirst({
            where: { email }
        });
        if(!isUserInTable){
            const hashPass = await bcrypt.hash(password,8);
            const addUser = await prisma.users.create({
                data: { username, email, password: hashPass }
            });
            if(!addUser){
                return res.status(401).json({ message:"Registration failed!" });
            }
            const token = generateToken(addUser, res);
            return res.status(201).json({
                message:"Account created",
                data: {
                    username,
                    email
                },
                token
            });
        }
        return res.status(400).json({ message:"email already in use"});
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const userLogin = async(req, res) => {
    const { email, password } = req.body;
    try {
        const isUserValid = await prisma.users.findUnique({
            where: { email }
        });
        if(!isUserValid){
            return res.status(401).json({ message:"Invalid credentials" });
        }
        const decryptPass = await bcrypt.compare(password, isUserValid.password);
        if(!decryptPass){
            return res.status(401).json({ message:"Invalid credentials" });
        }
        const token = generateToken(isUserValid, res)
        res.status(200).json({
            message:"You are logged in",
            data:{
                username: isUserValid.username
            },
            token
        })
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const userLogout = (req, res) => {
    res.clearCookie("jwt",{
        httpOnly: true,
        secure: process.env.NODE_ENV==="production",
        sameSite: "strict"
    });

    return res.status(200).json({ message:"You are logged out" });
}