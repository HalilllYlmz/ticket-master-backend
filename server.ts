import dotenv from 'dotenv';
dotenv.config();

import app from './src/app'; // Uzantı yazmana gerek yok
import { connectDB } from './src/config/db';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`🚀 Sunucu ${PORT} portunda çalışıyor...`);
    });
};

startServer();