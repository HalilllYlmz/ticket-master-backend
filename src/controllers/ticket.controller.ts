import z from "zod";
import { AuthRequest } from "../middlewares/auth.middleware";
import * as ticketService from "../services/ticket.service";
import { Response } from "express";

const buyTicketSchema = z.object({
    eventId: z.uuid()
});

export const buy = async (req: AuthRequest, res: Response) => {
    try {
        const { eventId } = buyTicketSchema.parse(req.body);
        const userId = req.user.id;

        const ticket = await ticketService.buyTicket(userId, eventId);

        res.status(201).json({ message: "Bilet başarıyla alındı!", ticket });
    } catch (error: any) {
        const statucCode = error.message.include("tükendi") ? 409 : 500;
        res.status(statucCode).json({ error: error.message });
    }
}

export const listMyTickets = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user.id;
        const myTickets = await ticketService.getUserTickets(userId);
        res.json(myTickets);
    } catch (error: any) {
        res.status(500).json({ error: error.message })
    }
};