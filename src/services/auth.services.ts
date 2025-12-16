import { db } from "../config/db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserLoginDto, UserRegisterDto } from "../types/auth.types";
import "dotenv/config";

const SALT_ROUNDS = 10;
const JWT_SCREEN = process.env.JWT_SECRET || "secret_key_1903";

export const registerUser = async (data: UserRegisterDto) => {
    const existingUser = await db.select().from(users).where(eq(users.email, data.email));
    if (existingUser.length > 0) {
        throw new Error("Bu email adresi zaten kulanımda!");
    }

    const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);

    const newUser = await db.insert(users).values({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: "USER"
    }).returning({
        id: users.id,
        name: users.name,
        email: users.email
    });

    return newUser[0];
};

export const loginUser = async (data: UserLoginDto) => {
    const userResult = await db.select().from(users).where(eq(users.email, data.email));
    const user = userResult[0];

    if (!user) throw new Error("Kullanıcı bulunamadı veya şifre yanlış");

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
        throw new Error("Kullanıcı bulunamadı veya şifre yanlış.")
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        JWT_SCREEN,
        { expiresIn: "1h" }
    );

    return {
        token, user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    };
};