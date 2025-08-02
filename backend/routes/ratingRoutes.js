import express from 'express';
import { createRating, getOrderRatings, getPizzaRatings, getRatingStats } from '../controllers/ratingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();


router.post('/', protect, createRating);

router.get('/order/:orderId', protect, getOrderRatings);

router.get('/pizza/:pizzaId', getPizzaRatings);

router.get('/stats', getRatingStats);

export default router; 