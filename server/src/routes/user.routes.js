import { Router } from 'express';
import * as userController from '../controller/user.controller.js';
import { checkToken } from '../config/middlewares/auth.middleware.js';

const router = Router();

router.post('/', userController.create);
router.post('/login', userController.login);
router.get('/', checkToken, userController.list);
router.get('/:userId', checkToken, userController.getUser);
router.get('/:userId/classes', checkToken, userController.getClasses);
router.get('/classes/:classId', checkToken, userController.getRegisteredUsers);
router.post('/:userId/classes/:classId', checkToken, userController.insertRegistration);
router.delete('/:userId/classes/:classId', checkToken, userController.deleteRegistration);
router.get('/:userId/payments', checkToken, userController.getPayments);
router.get('/adm/panel', checkToken, userController.getAdmPanel);
router.patch('/:userId', checkToken, userController.update);
router.patch('/:userId/password', checkToken, userController.updatePassword);

export default router;
