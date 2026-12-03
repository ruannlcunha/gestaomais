import { pool } from "../config/database/postgres.js"

export async function findAllMatriculaByTurmaId(classId) {
    const {rows} = await pool.query(`SELECT * FROM matricula WHERE turma_id = $1 AND ativo = true`, [classId]);
    return rows;
}

export async function deleteMatriculaById(registrationId) {
    const {rows} = await pool.query(
        `UPDATE matricula SET ativo = false WHERE id = $1 RETURNING id`,
        [registrationId]
    );
    return rows[0].id;
}