import { Router } from "express";
import * as ticketController from "../controllers/ticket.controller";
import { authenticationToken } from "../middlewares/auth.middleware";

const router = Router();

router.post("/buy", authenticationToken, ticketController.buy);
router.get("/my-tickets", authenticationToken, ticketController.listMyTickets);

export default router;