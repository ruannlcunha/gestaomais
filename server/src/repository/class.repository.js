import { pool } from "../config/database/postgres.js"
import { escreverCoringasUpdate } from "../utils/escrever-coringas.util.js";

export async function findTurmaById(classId) {
    const { rows } = await pool.query(
        "SELECT * FROM turma WHERE id = $1 AND ativo = true",
        [classId]
    );
    return rows[0];
}

export async function findAllTurma() {
    const { rows } = await pool.query("SELECT * FROM turma WHERE ativo = true");
    return rows;
}

export async function countTurma() {
    const {rows} = await pool.query(`SELECT COUNT(id) quantidade FROM turma WHERE ativo = true`);
    return rows[0].quantidade;
}

export async function insertTurma(name, description, color, paymentDay, dueDay, paymentValue, registrationValue) {
    const {rows} = await pool.query(`INSERT INTO turma (nome, descricao, color, dia_cobranca, dia_vencimento, mensalidade_valor, matricula_valor)
    VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
    [name, description, color, paymentDay, dueDay, paymentValue, registrationValue]);
    return rows[0].id;
}

export async function updateTurmaById(keys, values, classId) {
    const {rows} = await pool.query(
        `UPDATE turma SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length+1} RETURNING id`,
        [...values, classId]
    );
    return rows[0].id;
}

export async function deleteClassById(classId) {
    const {rows} = await pool.query(
        `UPDATE turma SET ativo = false WHERE id = $1 RETURNING id`,
        [classId]
    );
    return rows[0].id;
}