import * as userRepository from '../../repository/user.repository.js';

export async function getUserClassesService(userId) {
    const classes = await userRepository.findAllUsuarioMatriculas(userId)

    const classesResponse = classes.map(classObj=> {
        const { turma_id, turma_nome, turma_cor } = classObj
        return {
            id: turma_id,
            name: turma_nome,
            color: turma_cor
        }
    })

    return classesResponse;
}