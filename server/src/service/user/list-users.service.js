import * as userRepository from '../../repository/user.repository.js';

export async function listUsersService() {
    const users = await userRepository.findAllUsuario()

    const usersResponse = users.map(user => {
        const { id, nome } = user
        return {
            id,
            name: nome
        }
    })

    return usersResponse
}