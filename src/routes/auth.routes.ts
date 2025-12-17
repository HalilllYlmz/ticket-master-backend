import { Router, Request, Response } from "express";
import * as authController from "../controllers/auth.controller";
import { authenticationToken } from "../middlewares/auth.middleware";

const router = Router();

interface AuthRequest extends Request {
    user?: any;
}

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Kullanıcı kayıt ve giriş işlemleri
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Yeni kullanıcı kaydı oluşturur
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: test@mail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       201:
 *         description: Kullanıcı başarıyla oluşturuldu
 *       400:
 *         description: Geçersiz istek
 */
router.post("/register", authController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Kullanıcı girişi yapar ve JWT döner
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: test@mail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Başarılı giriş
 *       401:
 *         description: Yetkisiz
 */
router.post("/login", authController.login);

/**
 * @swagger
 * /auth/profile:
 *   get:
 *     summary: Giriş yapmış kullanıcının profilini döner
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Kullanıcı bilgileri
 *       401:
 *         description: Token yok veya geçersiz
 */
router.get(
    "/profile",
    authenticationToken,
    (req: AuthRequest, res: Response) => {
        res.json({
            message: "Bu veriyi görüyorsan giriş yapmışsın demektir! 🔓",
            user: req.user,
        });
    }
);

export default router;
