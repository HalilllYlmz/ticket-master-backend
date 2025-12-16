import { db } from "../config/db";
import { events } from "../db/schema";
import { CreateEventDto } from "../types/event.types";

export const createEvent = async (data: CreateEventDto) => {
    const priceInCents = Math.round(data.price * 100);

    const newEvent = await db.insert(events).values({
        name: data.name,
        description: data.description,
        date: new Date(data.date),
        location: data.location,
        price: priceInCents,
        totalTickets: data.totalTickets,
        availableTickets: data.totalTickets
    }).returning();

    return newEvent[0];
}

export const getEvents = async () => {
    return await db.select().from(events);
}