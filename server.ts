import dotenv from 'dotenv';
dotenv.config();

import app from './src/app';
import { connectDB } from './src/config/db';
import { connectToRabbitMQ } from './src/config/rabbitmq';
import { startEmailWorker } from './src/workers/email.worker';

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    await connectDB();
    await connectToRabbitMQ();
    startEmailWorker();
});