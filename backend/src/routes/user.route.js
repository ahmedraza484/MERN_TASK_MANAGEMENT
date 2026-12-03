import express from "express";
import { getUserDetails, login, logout, register } from "../controllers/user.controller.js";
import { isUserAuthenticated } from "../middlewares/auth.js";

const userRoutes = express.Router();

userRoutes.post("/register", register);
userRoutes.post("/login", login);
userRoutes.get("/getUserDetails", isUserAuthenticated, getUserDetails);
userRoutes.post("/logout", isUserAuthenticated, logout);

export default userRoutes;
