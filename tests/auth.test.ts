import request from "supertest";
import app from "../src/app";
import { client, connectDB } from "../src/config/db";
import { connectToRabbitMQ } from "../src/config/rabbitmq";
import { db } from "../src/config/db";
import redis from "../src/config/redis";
import { sql } from "drizzle-orm";

beforeAll(async () => {
    try {
        await connectDB();
        await connectToRabbitMQ();
    } catch (error) {
        console.error("Test Bağlantı Hatası:", error);
    }
});

afterAll(async () => {
    await redis.quit();
    await client.end();
    await new Promise(resolve => setTimeout(resolve, 500));
});

describe("Auth API Testleri", () => {
    const randomEmail = `test_${Date.now()}@example.com`;

    it("POST /api/auth/register -> Başarılı kayıt olmalı", async () => {
        const res = await request(app).post("/api/auth/register").send({
            name: "Test Kullanıcı",
            email: randomEmail,
            password: "password123"
        });
        expect(res.statusCode).toBe(201);
    });

    it("POST /api/auth/login -> Başarılı giriş yapmalı ve Token vermeli", async () => {
        const res = await request(app).post("/api/auth/login").send({
            email: randomEmail,
            password: "password123"
        });
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty("token");
    });

    it("POST /api/auth/register -> Aynı mail ile tekrar kayıt olamamalı", async () => {
        const res = await request(app).post("/api/auth/register").send({
            name: "Hacker",
            email: randomEmail,
            password: "123"
        });
        expect(res.statusCode).toBe(400);
    });
});