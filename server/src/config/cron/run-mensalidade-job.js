import { generateMonthlyPayments } from "./generate-monthly-payments.job.js";
import { pool } from "../database/postgres.js";

async function run() {
  try {
    console.log("Disparando geração de mensalidades manualmente...");
    const result = await generateMonthlyPayments();
    console.log("Resultado:", result);
  } catch (err) {
    console.error("Falha na execução manual:", err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

run();