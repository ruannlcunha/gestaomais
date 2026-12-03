import { Router } from 'express';
import * as classController from '../controller/class.controller.js';
import { checkToken } from '../config/middlewares/auth.middleware.js';

const router = Router();

router.post('/', checkToken, classController.create);
router.get('/:classId', checkToken, classController.getClass);
router.patch('/:classId', checkToken, classController.update);
router.delete('/:classId', checkToken, classController.deleteClass);
router.get('/', checkToken, classController.listClasses);

export default router;
