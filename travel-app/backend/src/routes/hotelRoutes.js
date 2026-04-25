import express from 'express';
import * as hotelController from '../controllers/hotelController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/search', hotelController.searchHotels);
router.get('/featured', hotelController.getFeaturedHotels);
router.get('/location/:city', hotelController.getHotelsByLocation);
router.get('/:id', hotelController.getHotelById);

// Admin routes
router.post('/', verifyToken, isAdmin, hotelController.addHotel);
router.put('/:id', verifyToken, isAdmin, hotelController.updateHotel);
router.delete('/:id', verifyToken, isAdmin, hotelController.deleteHotel);

export default router;
