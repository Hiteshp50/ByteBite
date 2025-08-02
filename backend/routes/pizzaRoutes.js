import express from 'express';
const router = express.Router();
import { getPizzas, getTrendingPizzas, getPizzaById, createPizza, updatePizza, deletePizza } from '../controllers/pizzaController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/').get(getPizzas).post(protect, admin, createPizza);
router.route('/trending').get(getTrendingPizzas);
router.route('/:id').get(getPizzaById).put(protect, admin, updatePizza).delete(protect, admin, deletePizza);

export default router;