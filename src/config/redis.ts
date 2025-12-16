import Redis from "ioredis";

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

const redis = new Redis(REDIS_URL);

redis.on("connect", () => {
    console.log("⚡ Redis bağlantısı başarılı!");
});

redis.on("error", (err) => {
    console.error("❌ Redis Hatası: ", err);
})

export default redis;