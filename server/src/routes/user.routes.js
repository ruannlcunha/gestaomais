import { Router } from 'express';
import * as usuarioController from '../controller/user.controller.js';
import { checkToken } from '../config/middlewares/auth.middleware.js';

const router = Router();

router.post('/', usuarioController.create);
router.post('/login', usuarioController.login);
router.get('/', checkToken, usuarioController.list);
router.get('/:userId', checkToken, usuarioController.getUser);
router.get('/:userId/classes', checkToken, usuarioController.getClasses);
router.get('/:userId/payments', checkToken, usuarioController.getPayments);
router.patch('/:userId', checkToken, usuarioController.update);
router.patch('/:userId/password', checkToken, usuarioController.updatePassword);

//Não usados
router.get('/', usuarioController.listarUsuarios);

export default router;
