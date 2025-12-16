import { db } from "../config/db";
import redis from "../config/redis";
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

    await redis.del("events:all");

    return newEvent[0];
}

export const getEvents = async () => {
    const CACHE_KEY = "events:all";

    const cachedData = await redis.get(CACHE_KEY);
    if (cachedData) {
        console.log("🚀 Veri Redis'ten geldi");
        return JSON.parse(cachedData);
    }

    console.log("🐢 Veri Databaseden çekiliyor");
    const allEvents = await db.select().from(events);

    if (allEvents.length > 0) {
        await redis.set(CACHE_KEY, JSON.stringify(allEvents), "EX", 60);
    }

    return allEvents;
}