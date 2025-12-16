const { drizzle } = require('drizzle-orm/node-postgres');
const { Client } = require('pg');

const connectionString = process.env.DATABASE_URL || "postgres://admin:rootpassword@localhost:5432/ticket_app";

const client = new Client({
    connectionString: connectionString,
});

const connectDB = async (retries = 5) => {
    while (retries > 0) {
        try {
            await client.connect();
            console.log("🐘 PostgreSQL Bağlantısı Başarılı!");
            return;
        } catch (error) {
            console.error(`❌ Veritabanı Bağlantı Hatası: ${error.message}`);
            retries -= 1;
            console.log(`⏳ Tekrar deneniyor... (Kalan deneme: ${retries})`);

            await new Promise(res => setTimeout(res, 5000));
        }
    }
    console.error("💥 Veritabanına bağlanılamadı, uygulama kapatılıyor.");
    process.exit(1);
};

const db = drizzle(client);

module.exports = { db, connectDB };