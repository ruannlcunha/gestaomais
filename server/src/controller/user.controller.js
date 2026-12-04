import { created, ok } from '../config/http/response.js';
import { getIO } from '../config/socket/socket.config.js';
import { loginService } from '../service/user/login.service.js';
import { createUserService } from '../service/user/create-user.service.js';
import { updateUserService } from '../service/user/update-user.service.js';
import { getUserPaymentsService } from '../service/user/get-user-payments.service.js';
import { getUserClassesService } from '../service/user/get-user-classes.service.js';
import { getUserService } from '../service/user/get-user.service.js';
import { updatePasswordService } from '../service/user/update-password.service.js';
import { listUsersService } from '../service/user/list-users.service.js';
import { getAdmPanelService } from '../service/user/get-adm-panel.service.js';
import { getRegisteredUsersService } from '../service/user/get-registered-users.service.js';
import { insertRegistrationService } from '../service/user/insert-registration.service.js';
import { deleteRegistrationService } from '../service/user/delete-registration.service.js';

export async function login(req, res) {
    const result = await loginService(req.body);
    return ok(res, result);
}

export async function create(req, res) {
    const result = await createUserService(req.body);
    getIO().emit("users");
    return created(res, result);
}

export async function update(req, res) {
    const { userId } = req.params;
    getIO().emit("users");
    const result = await updateUserService(userId, req.body);
    return ok(res, result);
}

export async function insertRegistration(req, res) {
    const { userId, classId } = req.params;
    getIO().emit("users");
    getIO().emit("class");
    const result = await insertRegistrationService(userId, classId, req.body);
    return created(res, result);
}

export async function deleteRegistration(req, res) {
    const { userId, classId } = req.params;
    getIO().emit("users");
    getIO().emit("class");
    const result = await deleteRegistrationService(userId, classId);
    return ok(res, result);
}

export async function updatePassword(req, res) {
    const { userId } = req.params;
    getIO().emit("users");
    const result = await updatePasswordService(userId, req.body);
    return ok(res, result);
}

export async function list(req, res) {
    const result = await listUsersService();
    return ok(res, result);
}

export async function getUser(req, res) {
    const { userId } = req.params;
    const result = await getUserService(userId);
    return ok(res, result);
}

export async function getClasses(req, res) {
    const { userId } = req.params;
    const result = await getUserClassesService(userId);
    return ok(res, result);
}

export async function getPayments(req, res) {
    const { userId } = req.params;
    const result = await getUserPaymentsService(userId);
    return ok(res, result);
}

export async function getAdmPanel(req, res) {
    const result = await getAdmPanelService();
    return ok(res, result);
}

export async function getRegisteredUsers(req, res) {
    const { classId } = req.params;
    const result = await getRegisteredUsersService(classId);
    return ok(res, result);
}
