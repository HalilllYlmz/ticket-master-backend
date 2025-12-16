import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import * as eventService from "../services/event.services";
import { z } from "zod";

const createEventSchema = z.object({
    name: z.string().min(3),
    description: z.string().optional(),
    date: z.string().datetime(),
    location: z.string().min(3),
    price: z.coerce.number().min(0),
    totalTickets: z.coerce.number().int().positive()
});

export const create = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user.role !== "ADMIN") {
            return res.status(403).json({ error: "Bu işlem için yetkiniz yok!" })
        }
        const validatedData = createEventSchema.parse(req.body);
        const event = await eventService.createEvent(validatedData);
        res.status(201).json({ message: "Etkinlik oluşturuldu", event });
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: error.issues });
        } else {
            res.status(400).json({ error: error.message });
        }
    }
}

export const list = async (req: AuthRequest, res: Response) => {
    try {
        const events = await eventService.getEvents();
        res.json(events);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};