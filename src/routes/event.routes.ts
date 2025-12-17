import { Router } from "express";
import * as eventController from "../controllers/event.controller";
import { authenticationToken } from "../middlewares/auth.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Etkinlik yönetimi
 */

/**
 * @swagger
 * /events:
 *   post:
 *     summary: Yeni etkinlik oluşturur
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - date
 *               - location
 *               - price
 *             properties:
 *               title:
 *                 type: string
 *                 example: Rock Concert
 *               description:
 *                 type: string
 *                 example: Canlı müzik etkinliği
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-12-31T20:00:00.000Z
 *               location:
 *                 type: string
 *                 example: İstanbul
 *               price:
 *                 type: number
 *                 example: 250
 *     responses:
 *       201:
 *         description: Etkinlik başarıyla oluşturuldu
 *       401:
 *         description: Yetkisiz (Token yok veya geçersiz)
 */
router.post("/", authenticationToken, eventController.create);

/**
 * @swagger
 * /events:
 *   get:
 *     summary: Tüm etkinlikleri listeler
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: Etkinlik listesi
 */
router.get("/", eventController.list);

export default router;
