import * as classRepository from '../../repository/class.repository.js';

export async function listClassesService() {
    const classes = await classRepository.findAllTurma()

    const classesResponse = classes.map(classObj => {
        const { id, nome, color } = classObj
        return {
            id,
            name: nome,
            color
        }
    })

    return classesResponse
}