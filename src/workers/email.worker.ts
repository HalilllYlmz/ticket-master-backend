import amqp from "amqplib";

const RABBITMQ_URL = process.env.RABBITMQ_URL || "amqp://localhost:5672";

export const startEmailWorker = async () => {
    try {
        const connection = await amqp.connect(RABBITMQ_URL);
        const channel = await connection.createChannel();
        const queue = "email_queue";

        await channel.assertQueue(queue, { durable: true });

        console.log("👷 Email Worker çalışıyor ve iş bekliyor...");

        channel.consume(queue, (msg) => {
            if (msg !== null) {
                const content = JSON.parse(msg.content.toString());
                console.log("📥 [Worker] Yeni iş geldi:", content.type);

                setTimeout(() => {
                    console.log(`✅ [Worker] Mail gönderildi: UserID ${content.userId} -> ${content.emailContent}`);
                    channel.ack(msg);
                }, 2000);
            }
        })
    } catch (error) {
        console.error("Worker başlatılamadı:", error);
    }
}