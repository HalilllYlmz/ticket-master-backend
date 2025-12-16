import { db } from "../config/db"
import redis from "../config/redis"
import { events, tickets } from "../db/schema"
import { eq, sql } from "drizzle-orm"

export const buyTicket = async (userId: string, eventId: string) => {
    return await db.transaction(async (tx) => {
        const updateResult = await tx
            .update(events)
            .set({
                availableTickets: sql`${events.availableTickets} - 1`
            })
            .where(
                sql`${events.id} = ${eventId} AND ${events.availableTickets} > 0`
            )
            .returning({ id: events.id });

        if (updateResult.length === 0) {
            throw new Error("Üzgünüz, biletler tükendi!");
        }

        const newTicket = await tx.insert(tickets).values({
            userId: userId,
            eventId: eventId,
            status: "SOLD",
        }).returning();

        await redis.del("events:all");

        return newTicket[0];
    })
}

export const getUserTickets = async (userId: string) => {
    return await db.query.tickets.findMany({
        where: eq(tickets.userId, userId),
        with: {
            event: true
        }
    });
}