const {
    DeleteBooking,
    updateBookingStatus,
    getBookings,
    getMyBookings,
    createBooking,
    getAdminMetrics,
    searchBooking
} = require('../controllers/bookingController')


const express = require("express");
const router = express.Router();
const authMiddleware = require("../middelware/authMiddleware");

router.post('/',authMiddleware(), createBooking)
router.get('/all', authMiddleware(), getBookings)
router.get('/search', searchBooking)

router.get('/mybookings', authMiddleware(), getMyBookings);
router.get('/metrics', authMiddleware(), getAdminMetrics);
router.put('/:id/status', authMiddleware(), updateBookingStatus);

module.exports = router;