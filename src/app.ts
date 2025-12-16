import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from "./routes/auth.routes";

const app: Application = express();

// Middleware'ler
app.use(helmet());
app.use(cors());
app.use(express.json());

// Sağlık Kontrolü
app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'success', message: 'Sistem çalışıyor 🚀 (TypeScript)' });
});

app.use("/api/auth", authRoutes);

export default app;