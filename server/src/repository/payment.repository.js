import { pool } from "../config/database/postgres.js"

export async function findMensalidadeById(paymentId) {
    const {rows} = await pool.query(`
        SELECT me.*, t.nome turma_nome, p.comprovante, p.data_pagamento FROM matricula m
        INNER JOIN turma t ON t.id = m.turma_id
        INNER JOIN mensalidade me ON m.id = me.matricula_id
        LEFT JOIN pagamento p ON p.mensalidade_id = me.id
        WHERE me.id = $1 AND me.ativo = true
        `, [paymentId]);
    return rows[0];
}
