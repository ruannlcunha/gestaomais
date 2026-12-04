import { Router } from 'express';
import { ok } from './config/http/response.js';
import userRoutes from './routes/user.routes.js';
import classRoutes from './routes/class.routes.js';
import paymentRoutes from './routes/payment.routes.js';
import * as paymentController from './controller/payment.controller.js';

const router = Router();

router.get('/conexao', (req, res) => { return ok(res, true); });

router.post('/webhooks/mercadopago', paymentController.mercadopagoWebhook);

router.use('/users', userRoutes);
router.use('/classes', classRoutes);
router.use('/payments', paymentRoutes);

export default router;