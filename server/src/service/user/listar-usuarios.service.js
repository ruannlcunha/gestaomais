import * as userRepository from '../../repository/user.repository.js';

export async function listarUsuariosService() {
    const usuarios = await userRepository.findAllUsuarios();
    const usuariosResponse = usuarios.map(usuario=> {
        const {id, apelido, role} = usuario
        return {id, apelido, role}
    })
    return usuariosResponse;
}