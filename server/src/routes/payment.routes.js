import { Router } from 'express';
import * as paymentController from '../controller/payment.controller.js';
import { checkToken } from '../config/middlewares/auth.middleware.js';

const router = Router();

router.get('/:paymentId', checkToken, paymentController.getPayment);

export default router;
