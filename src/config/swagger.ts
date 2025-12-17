import swaggerJsdoc from "swagger-jsdoc";
import path from "path";

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Ticket Master API 🎟️",
            version: "1.0.0",
            description: "Node.js & TypeScript Backend API Dokümantasyonu",
            contact: {
                name: "Backend Team",
            },
        },
        servers: [
            {
                url: "http://localhost:3000/api",
                description: "Local Server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
        security: [],
    },
    apis: [path.join(__dirname, "../routes/*.ts")],
};

export const swaggerSpec = swaggerJsdoc(options);