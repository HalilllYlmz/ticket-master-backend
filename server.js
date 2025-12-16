require('dotenv').config();
const app = require('./src/app');
const { connectDB } = require('./src/config/db');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    // Önce Veritabanına Bağlan
    await connectDB();

    // Sonra Sunucuyu Başlat
    app.listen(PORT, () => {
        console.log(`🚀 Sunucu ${PORT} portunda çalışıyor...`);
    });
};

startServer();