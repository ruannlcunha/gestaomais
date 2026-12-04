import * as userRepository from '../../repository/user.repository.js';

export async function getRegisteredUsersService(classId) {
    const users = await userRepository.findUsuarioMatriculaByTurmaId(classId)

    const usersResponse = users.map(user => {
        const { id, nome } = user
        return {
            id,
            name: nome
        }
    })

    return usersResponse
}