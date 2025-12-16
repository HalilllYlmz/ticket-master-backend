import amqp from "amqplib";

const RABBITMQ_URL = process.env.RABBITMQ_URL || "amqp://localhost:5672";
let channel: amqp.Channel | null = null;

export const connectToRabbitMQ = async () => {
    try {
        const connection = await amqp.connect(RABBITMQ_URL);
        channel = await connection.createChannel();

        await channel.assertQueue("email_queue", { durable: true });

        console.log("🐰 RabbitMQ Bağlantısı Başarılı!");
        return channel;
    } catch (error) {
        console.error("❌ RabbitMQ Bağlantısı Hatası: ", error);
        setTimeout(connectToRabbitMQ, 5000);
    }
};

export const sentToQueue = async (queue: string, message: any) => {
    if (!channel) {
        console.warn("⚠️ RabbitMQ kanalı hazır değil, mesaj gönderilemedi.");
        return;
    }

    channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
    console.log(`📨 Kuyruğa mesaj atıldı: ${queue}`);
}