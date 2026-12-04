import { pool } from "../config/database/postgres.js";

export async function findMensalidadeById(paymentId) {
    const { rows } = await pool.query(`
        SELECT me.*, t.nome turma_nome, p.comprovante, p.data_pagamento FROM matricula m
        INNER JOIN turma t ON t.id = m.turma_id
        INNER JOIN mensalidade me ON m.id = me.matricula_id
        LEFT JOIN pagamento p ON p.id = me.pagamento_id
        WHERE me.id = $1 AND me.ativo = true
        `, [paymentId]);
    return rows[0];
}

export async function findPagamentoById(pagamentoId) {
    const { rows } = await pool.query(`
        SELECT id, mensalidade_id, comprovante, data_pagamento
        FROM pagamento
        WHERE id = $1
        `, [pagamentoId]);
    return rows[0];
}

export async function countPendingPayments() {
    const { rows } = await pool.query(`
        SELECT COUNT(id) quantidade FROM mensalidade
        WHERE pago = false AND data_fim >= CURRENT_DATE
        `);
    return rows[0].quantidade;
}

export async function countExpiredPayments() {
    const { rows } = await pool.query(`
        SELECT COUNT(id) quantidade FROM mensalidade
        WHERE pago = false AND data_fim < CURRENT_DATE
        `);
    return rows[0].quantidade;
}

export async function insertMensalidadeMatricula(registrationId, value) {
    const { rows } = await pool.query(`
        INSERT INTO mensalidade (matricula_id, data_inicio, data_fim, valor, is_matricula)
        VALUES ($1, now(), '2099-12-31 00:00:00', $2, true) RETURNING id
        `, [registrationId, value]);
    return rows[0].id;
}

export async function insertPixPagamento(mensalidadeId, codigoPix) {
    const { rows } = await pool.query(`
        INSERT INTO pagamento (mensalidade_id, comprovante, data_pagamento)
        VALUES ($1, $2, NULL)
        RETURNING id
        `, [mensalidadeId, codigoPix]);
    return rows[0].id;
}

export async function confirmPagamento(pagamentoId, receiptCode) {
    const { rows } = await pool.query(`
        UPDATE pagamento
        SET data_pagamento = COALESCE(data_pagamento, now()),
            comprovante = COALESCE($2, comprovante)
        WHERE id = $1
        RETURNING id
        `, [pagamentoId, receiptCode ?? null]);
    return rows[0]?.id ?? pagamentoId;
}

export async function insertPagamento(registrationId, receipt) {
    const { rows } = await pool.query(`
        INSERT INTO pagamento
        (mensalidade_id, comprovante, data_pagamento)
        VALUES ($1, $2, now())
        RETURNING id
        `, [registrationId, receipt]);
    return rows[0].id;
}

export async function updateMensalidadePago(receiptId, paymentId) {
    const { rows } = await pool.query(`
        UPDATE mensalidade SET pago = true, pagamento_id = $1
        WHERE id = $2
        RETURNING id
        `, [receiptId, paymentId]);
    return rows[0].id;
}

export async function updateMensalidadePagoManual(observation, registrationId) {
    const { rows } = await pool.query(`
        UPDATE mensalidade SET pago = true, pago_manual = true, observacao = $1
        WHERE id = $2
        RETURNING id
        `, [observation, registrationId]);
    return rows[0].id;
}

export async function linkPagamentoToMensalidade(pagamentoId, mensalidadeId) {
    const { rows } = await pool.query(`
        UPDATE mensalidade
        SET pagamento_id = $1
        WHERE id = $2
        RETURNING id
        `, [pagamentoId, mensalidadeId]);
    return rows[0]?.id;
}