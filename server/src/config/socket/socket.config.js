import { Server } from "socket.io";
import jwt from "jsonwebtoken";

let io;

export function socketConfig(server, socketMessages, socketListeningDB) {
    io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST", "PATCH", "DELETE"],
            allowedHeaders: ["Content-Type", "Authorization", "ngrok-skip-browser-warning"],
            credentials: true,
        },
    });

    // Middleware de autenticação JWT no handshake do Socket.IO
    io.use((socket, next) => {
        const token =
            socket.handshake.auth?.token ||
            socket.handshake.headers?.authorization?.replace(/^Bearer\s+/i, "");

        if (!token) {
            return next(new Error("Token não informado na conexão do socket."));
        }

        try {
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET || "troque-essa-chave-no-env"
            );

            socket.usuario = {
                id: decoded.sub,
                role: decoded.role,
            };

            return next();
        } catch (error) {
            return next(new Error("Token inválido ou expirado no socket."));
        }
    });

    if (socketMessages) {
        io.on("connection", (socket) => {
            console.log("🟢 Usuário conectado:", socket.id, "| userId:", socket.usuario?.id);

            socket.on("disconnect", () => {
                console.log("🔴 Usuário desconectado:", socket.id);
            });
        });
    }

    return io;
}

export function getIO() {
    if (!io) {
        throw new Error("Socket.IO não inicializado!");
    }
    return io;
}