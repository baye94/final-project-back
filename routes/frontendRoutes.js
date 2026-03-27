import express from 'express';
import { createReservation, createCateringRequest, createOrder, getMenuItems } from '../controllers/frontendController.js';

const router = express.Router();

router.post('/reservations', createReservation);
router.post('/catering', createCateringRequest);
router.post('/orders', createOrder);
router.get('/menu', getMenuItems);

export default router;
