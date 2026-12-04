import cron from "node-cron";
import { pool } from "../database/postgres.js";

const TIMEZONE = "America/Sao_Paulo";

function getTodayInSaoPaulo() {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const parts = formatter.formatToParts(new Date());
  const year = Number(parts.find((p) => p.type === "year").value);
  const month = Number(parts.find((p) => p.type === "month").value);
  const day = Number(parts.find((p) => p.type === "day").value);

  return { year, month, day };
}

function buildSaoPauloTimestamp(year, month, desiredDay, endOfDay = false) {
  const lastDayOfMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const safeDay = Math.min(Math.max(Number(desiredDay) || 1, 1), lastDayOfMonth);

  const mm = String(month).padStart(2, "0");
  const dd = String(safeDay).padStart(2, "0");
  const timePart = endOfDay ? "23:59:59.999-03:00" : "00:00:00.000-03:00";

  return `${year}-${mm}-${dd}T${timePart}`;
}

export async function generateMonthlyPayments() {
  const { year, month, day } = getTodayInSaoPaulo();

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const { rows: eligibleEnrollments } = await client.query(
      `
      SELECT
        m.id AS matricula_id,
        t.dia_cobranca,
        t.dia_vencimento,
        t.mensalidade_valor
      FROM matricula m
      INNER JOIN turma t ON t.id = m.turma_id
      INNER JOIN usuario u ON u.id = m.usuario_id
      WHERE m.ativo = true
        AND t.ativo = true
        AND u.ativo = true
        AND $1 >= t.dia_cobranca
        AND NOT EXISTS (
          SELECT 1
          FROM mensalidade ms
          WHERE ms.matricula_id = m.id
            AND ms.ativo = true
            AND ms.is_matricula = false
            AND EXTRACT(YEAR FROM (ms.data_inicio AT TIME ZONE 'UTC' AT TIME ZONE $2)) = $3
            AND EXTRACT(MONTH FROM (ms.data_inicio AT TIME ZONE 'UTC' AT TIME ZONE $2)) = $4
        )
      `,
      [day, TIMEZONE, year, month]
    );

    let insertedCount = 0;

    for (const row of eligibleEnrollments) {
      const dataInicio = buildSaoPauloTimestamp(year, month, row.dia_cobranca, false);
      const dataFim = buildSaoPauloTimestamp(year, month, row.dia_vencimento, true);
      const valor = Number(row.mensalidade_valor) || 0;

      await client.query(
        `
        INSERT INTO mensalidade (
          matricula_id,
          data_inicio,
          data_fim,
          valor,
          is_matricula,
          pago,
          pago_manual,
          ativo
        )
        VALUES ($1, $2::timestamptz, $3::timestamptz, $4, false, false, false, true)
        `,
        [row.matricula_id, dataInicio, dataFim, valor]
      );

      insertedCount++;
    }

    await client.query("COMMIT");
    console.log(
      `[MensalidadeJob] Concluído em ${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}: ${insertedCount} mensalidade(s) gerada(s).`
    );

    return { insertedCount };
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("[MensalidadeJob] Erro ao gerar mensalidades:", error);
    throw error;
  } finally {
    client.release();
  }
}

export function startMonthlyPaymentCron() {
  const task = cron.schedule(
    "0 0 * * *",
    async () => {
      try {
        await generateMonthlyPayments();
      } catch {
      }
    },
    {
      timezone: TIMEZONE,
    }
  );

  return task;
}