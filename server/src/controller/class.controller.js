import { created, ok } from '../config/http/response.js';
import { getIO } from '../config/socket/socket.config.js';
import { createClassService } from '../service/class/create-class.service.js';
import { deleteClassService } from '../service/class/delete-class.service.js';
import { getClassService } from '../service/class/get-class.service.js';
import { listClassesService } from '../service/class/list-classes.service.js';
import { updateClassService } from '../service/class/update-class.service.js';

export async function create(req, res) {
    const result = await createClassService(req.body);
    getIO().emit("classes");

    return created(res, result);
}

export async function getClass(req, res) {
    const { classId } = req.params;
    const result = await getClassService(classId);
    return ok(res, result);
}

export async function listClasses(req, res) {
    const result = await listClassesService();
    return ok(res, result);
}

export async function update(req, res) {
    const { classId } = req.params;
    const result = await updateClassService(classId, req.body);
    getIO().emit("classes");

    return ok(res, result);
}

export async function deleteClass(req, res) {
    const { classId } = req.params;
    const result = await deleteClassService(classId);
    getIO().emit("classes");

    return ok(res, result);
}