import express from 'express'
import { cancelBooking, createBooking, getAllBookings, updateBookingStatus } from '../controllers/booking.controller'
import { authenticate } from '../middlewares/auth.middleware'


const router = express.Router()

// POST - CREATE BOOKING (AUTHENTICATED USER)
router.post('/bookings' , authenticate , createBooking)

// GET - GET USER BOOKINGS (AUTHENTICATED USER)
router.get('/bookings' , authenticate , getAllBookings)

// PUT - UPDATE EXISTING BOOKING (AUTHENTICATED USER)
router.put('/bookings/:bookingId' , authenticate , cancelBooking)

// GET - GET ALL BOOKINGS
router.get('/bookings' , getAllBookings)

// PUT - UPDATE BOOKING STATUS
router.put('/bookings/:bookingId' , updateBookingStatus)


export default router