import { Router } from "express";
import * as ticketController from "../controllers/ticket.controller";
import { authenticationToken } from "../middlewares/auth.middleware";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Tickets
 *   description: Bilet satın alma ve kullanıcı biletleri
 */

/**
 * @swagger
 * /tickets/buy:
 *   post:
 *     summary: Etkinlik için bilet satın alır
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventId
 *               - quantity
 *             properties:
 *               eventId:
 *                 type: string
 *                 example: 64f12ab9123abc456def7890
 *               quantity:
 *                 type: number
 *                 example: 2
 *     responses:
 *       201:
 *         description: Bilet satın alma başarılı
 *       400:
 *         description: Yetersiz bilet veya geçersiz istek
 *       401:
 *         description: Yetkisiz (Token yok veya geçersiz)
 */
router.post("/buy", authenticationToken, ticketController.buy);

/**
 * @swagger
 * /tickets/my-tickets:
 *   get:
 *     summary: Giriş yapmış kullanıcının biletlerini listeler
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Kullanıcı biletleri listesi
 *       401:
 *         description: Yetkisiz
 */
router.get("/my-tickets", authenticationToken, ticketController.listMyTickets);

export default router;
