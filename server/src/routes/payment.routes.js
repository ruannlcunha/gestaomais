import { Router } from 'express';
import * as paymentController from '../controller/payment.controller.js';
import { checkToken } from '../config/middlewares/auth.middleware.js';

const router = Router();

router.get('/:paymentId', checkToken, paymentController.getPayment);
router.post('/:paymentId/pix', checkToken, paymentController.generatePix);
router.post('/:paymentId/pay', checkToken, paymentController.pay);
router.post('/:paymentId/pay/manual', checkToken, paymentController.payManual);

export default router;