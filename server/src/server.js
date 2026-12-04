import { pool } from "./config/database/postgres.js"
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import routes from './routes.js';
import { errorHandler } from './config/handler/error.handler.js';
import { socketConfig } from "./config/socket/socket.config.js";
import { startMonthlyPaymentCron } from "./config/cron/generate-monthly-payments.job.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json({ limit: '100mb' }));
app.use(routes);
app.use(errorHandler);
const server = http.createServer(app);

const socketListeningDB = true;
const socketMessages = true;
socketConfig(server, socketMessages, socketListeningDB);

async function main() {

    async function testConnection() {
        try {
            const client = await pool.connect();
            console.log('Conectado ao PostgreSQL com sucesso!');
            client.release();
        } catch (err) {
            console.error('Erro ao conectar ao PostgreSQL:', err);
        }
    }
    testConnection();
    startMonthlyPaymentCron();

    server.listen(PORT, (error) => {
        if (error) {
            console.log(`Ocorreu um erro ao iniciar o servidor na porta ${PORT}`)
            return;
        }
        console.log(`O servidor está rodando na porta ${PORT}`)
    })
}

main();
