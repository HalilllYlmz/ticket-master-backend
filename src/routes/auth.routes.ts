import { Router, Request, Response } from "express";
import * as authController from "../controllers/auth.controller";
import { authenticationToken } from "../middlewares/auth.middleware";

const router = Router();

interface AuthRequest extends Request {
    user?: any;
}

router.post("/register", authController.register);
router.post("/login", authController.login);

router.get("/profile", authenticationToken, (req: AuthRequest, res: Response) => {
    res.json({
        message: "Bu veriyi görüyorsan giriş yapmışsın demektir! 🔓",
        user: req.user
    });
});
export default router;