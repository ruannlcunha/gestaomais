import { pool } from "../config/database/postgres.js"
import { escreverCoringasUpdate } from "../utils/escrever-coringas.util.js";

export async function findAllUsuario() {
    const {rows} = await pool.query("SELECT id, nome FROM usuario WHERE ativo = true");
    return rows;
}

export async function findUsuarioById(userId) {
    const { rows } = await pool.query(
        "SELECT * FROM usuario WHERE id = $1 AND ativo = true",
        [userId]
    );
    return rows[0];
}

export async function findUsuarioByEmail(email) {
    const { rows } = await pool.query(
        "SELECT * FROM usuario WHERE email = $1 AND ativo = true",
        [email]
    );
    return rows[0];
}

export async function findAllUsuarioMensalidadeByUsuarioId(userId) {
    const {rows} = await pool.query(`
        SELECT me.*, t.nome turma_nome FROM usuario u
        INNER JOIN matricula m ON m.usuario_id = u.id 
        INNER JOIN turma t ON t.id = m.turma_id
        INNER JOIN mensalidade me ON m.id = me.matricula_id
        WHERE u.id = $1 AND me.ativo = true
        `, [userId]);
    return rows;
}

export async function findAllUsuarioMatriculas(userId) {
    const {rows} = await pool.query(`
        SELECT t.id turma_id, t.nome turma_nome, t.color turma_cor FROM usuario u
        INNER JOIN matricula m ON m.usuario_id = u.id 
        INNER JOIN turma t ON t.id = m.turma_id
        WHERE u.id = $1 AND m.ativo = true
        `, [userId]);
    return rows;
}

export async function insertUsuario(name, cpf, email, password) {
    const {rows} = await pool.query("INSERT INTO usuario (nome, cpf, email, senha) VALUES ($1, $2, $3, $4) RETURNING id", [name, cpf, email, password]);
    return rows[0].id;
}

export async function updateUsuarioById(keys, values, usuarioId) {
    const {rows} = await pool.query(
        `UPDATE usuario SET ${escreverCoringasUpdate(keys)} WHERE id = $${keys.length+1} RETURNING id`,
        [...values, usuarioId]
    );
    return rows[0].id;
}

export async function updateUsuarioSenhaById(password, userId) {
    const {rows} = await pool.query(
        `UPDATE usuario SET senha = $1 WHERE id = $2 RETURNING id`,
        [password, userId]
    );
    return rows[0].id;
}