import { Router } from "express";
import validate from "../../common/middleware/validate.js";
import RegisterDto from "./dto/register.dto.js";
import * as Controller from "./auth.controller.js"
import LoginDto from "./dto/login.dto.js";
import { authenticate } from "./auth.middleware.js";

const router = Router();

router.post("/register", validate(RegisterDto), Controller.register)

router.post("/login", validate(LoginDto), Controller.login)

router.post("/refresh", Controller.refresh)

router.post("/logout", authenticate, Controller.logout)

export default router