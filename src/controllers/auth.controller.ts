import { Request, Response } from "express";
import * as authService from "../services/auth.services";
import { z } from "zod";

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.email(),
    password: z.string().min(6)
});

const loginSchema = z.object({
    email: z.email(),
    password: z.string()
});

export const register = async (req: Request, res: Response) => {
    try {
        const validateData = registerSchema.parse(req.body);

        const user = await authService.registerUser(validateData);

        res.status(201).json({ message: "Kayıt başarılı ", user });
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: error.message });
        } else {
            res.status(400).json({ error: error.message });
        }
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const validatedData = loginSchema.parse(req.body);
        const result = await authService.loginUser(validatedData);

        res.json(result);
    } catch (error: any) {
        res.status(401).json({ error: error.message });
    }
};