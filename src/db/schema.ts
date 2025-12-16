import { pgTable, uuid, varchar, integer, timestamp, boolean, text, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ------------------------------------------
// 1. USERS TABLOSU
// ------------------------------------------
export const users = pgTable('users', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    password: text('password').notNull(),
    role: varchar('role', { length: 50 }).default('USER').notNull(),
    createdAt: timestamp('created_at').defaultNow(),
});

// ------------------------------------------
// 2. EVENTS TABLOSU
// ------------------------------------------
export const events = pgTable('events', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    date: timestamp('date').notNull(),
    location: varchar('location', { length: 255 }).notNull(),

    price: integer('price').notNull(),

    totalTickets: integer('total_tickets').notNull(),

    availableTickets: integer('available_tickets').notNull(),

    createdAt: timestamp('created_at').defaultNow(),
}, (table) => {
    return {
        dateIdx: index('date_idx').on(table.date),
        priceIdx: index('price_idx').on(table.price),
    };
});

// ------------------------------------------
// 3. TICKETS TABLOSU
// ------------------------------------------
export const tickets = pgTable('tickets', {
    id: uuid('id').defaultRandom().primaryKey(),

    // İlişkiler (Foreign Keys)
    eventId: uuid('event_id').references(() => events.id).notNull(),
    userId: uuid('user_id').references(() => users.id).notNull(),

    // Bilet durumu: 'SOLD', 'RESERVED', 'CANCELED'
    status: varchar('status', { length: 20 }).default('SOLD').notNull(),

    // Satın alma tarihi
    purchasedAt: timestamp('purchased_at').defaultNow(),
});

// ------------------------------------------
// İLİŞKİLER (RELATIONS) - Kod tarafında join yapmak için
// ------------------------------------------

// Bir Event'in birden çok Bileti olabilir (One-to-Many)
export const eventsRelations = relations(events, ({ many }) => ({
    tickets: many(tickets),
}));

// Bir Bilet, bir Event'e ve bir User'a aittir (Many-to-One)
export const ticketsRelations = relations(tickets, ({ one }) => ({
    event: one(events, {
        fields: [tickets.eventId],
        references: [events.id],
    }),
    user: one(users, {
        fields: [tickets.userId],
        references: [users.id],
    }),
}));

// Bir User'ın birden çok Bileti olabilir
export const usersRelations = relations(users, ({ many }) => ({
    tickets: many(tickets),
}));