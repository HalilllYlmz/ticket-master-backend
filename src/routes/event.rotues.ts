import { Router } from "express";
import * as eventController from "../controllers/event.controller";
import { authenticationToken } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authenticationToken, eventController.create);
router.post("/", eventController.list);

export default router;