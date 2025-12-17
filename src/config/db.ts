import { drizzle } from 'drizzle-orm/node-postgres';
import { Client } from 'pg';
import dotenv from 'dotenv';
import * as schema from "../db/schema";


dotenv.config();

const connectionString = process.env.DATABASE_URL || "postgres://admin:rootpassword@localhost:5432/ticket_app";

export const client = new Client({
    connectionString: connectionString,
});

export const connectDB = async (retries = 5): Promise<void> => {
    while (retries > 0) {
        try {
            await client.connect();
            console.log("🐘 PostgreSQL Bağlantısı Başarılı!");
            return;
        } catch (error: any) {
            console.error(`❌ Veritabanı Bağlantı Hatası: ${error.message}`);
            retries -= 1;
            console.log(`⏳ Tekrar deneniyor... (Kalan deneme: ${retries})`);
            await new Promise(res => setTimeout(res, 5000));
        }
    }
    console.error("💥 Veritabanına bağlanılamadı.");
    process.exit(1);
};

export const db = drizzle(client, {
    schema
});