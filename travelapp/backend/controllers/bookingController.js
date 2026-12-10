const Booking = require('../models/booking')
const Hotel = require('../models/hotel')
const Package = require('../models/package')
const Inquiry = require('../models/inquiry')
const Blog = require('../models/blog')
const User = require('../models/user')

//post
exports.createBooking = async (req, res) => {
    try {
        const { bookingType, packageId, hotelId, travelDate, checkInDate, checkOutDate, guests, fullName, email, phone, specialRequests } = req.body;
        const isHotel = bookingType === 'hotel';
        let totalPrice = 0;

        if (isHotel) {
            const hotel = await Hotel.findById(hotelId);
            if (!hotel) {
                return res.status(404).json({ message: 'Hotel not found' });
            }

            totalPrice = hotel.priceperday * Number(guests);

            if(Number(phone.length) < 10 ){
               return res.status(400).json({ message: "Please check your number. It looks like you missed a digit." }) 
            }
            //validate date chack
            if (checkInDate && new Date(checkInDate) < new Date(new Date().setHours(0, 0, 0, 0))) {
                return res.status(400).json({ message: 'Check-in date cannot be in the past' })
            }
            if (checkInDate && checkOutDate && new Date(checkOutDate) <= new Date(checkInDate)) {
                return res.status(400).json({ message: 'Check-out date must be after check-in date' });
            }
            //validate guest count
            if (Number(guests) > 10) {
                return res.status(400).json({ message: "Not allow maximum member" })
            }
        } else {
            const foundPackage = await Package.findById(packageId);
            if (!foundPackage) {
                return res.status(404).json({ message: 'Package not found' });
            }
            if(Number(phone.length) < 10 ){
               return res.status(400).json({ message: "your enter number must be 10 digit" }) 
            }
            //validate guest count
            if (Number(guests) > foundPackage.maxGroupSize) {
                return res.status(400).json({ message: "Not allow maximum groupsize" })
            }

            if (travelDate && new Date(travelDate) < new Date(new Date().setHours(0, 0, 0, 0))) {
                return res.status(400).json({ message: 'Travel date cannot be in the past' });
            }
            totalPrice = foundPackage.priceperday * Number(guests);

        }
        const booking = new Booking({
            user: req.user._id,
            bookingType: bookingType || 'package',
            packageId: isHotel ? undefined : packageId,
            hotelId: isHotel ? hotelId : undefined,
            travelDate: isHotel ? undefined : travelDate,
            checkInDate: isHotel ? checkInDate : undefined,
            checkOutDate: isHotel ? checkOutDate : undefined,
            guests: Number(guests),
            totalPrice,
            fullName,
            email,
            phone,
            specialRequests,
        });

        const createdBooking = await booking.save();
        res.status(201).json({ success: true, data: createdBooking });

    } catch (error) {
        res.status(500).json({ message: 'Failed to create booking', error: error.message });
    }
};

//get logged in user 
exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('packageId', 'name image destination duration priceperday')
            .populate('hotelId', 'name image destination priceperday')
            .sort({ createdAt: -1 });
        res.json({ success: true, data: bookings });

    } catch (error) {
        res.status(500).json({ message: "Feiled to get booking", error })
    }
};

// @desc    Get all bookings (Admin only)
exports.getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({})
            .populate('user', 'name email')
            .populate('packageId', 'name totaldays totalnight priceperday')
            .populate('hotelId', 'name priceperday location')
            .sort({ createdAt: -1 });
        res.json({ success: true, count: bookings.length, data: bookings });
    } catch (error) {
        res.status(500).json({ message: "Feiled to get booking", error })
    }
};

// @desc    Update booking status (Admin only)
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
exports.updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!['Pending', 'Confirmed', 'Cancelled'].includes(status)) {
            return res.status(400).json({ message: 'Invalid booking status' });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        booking.status = status;
        const updatedBooking = await booking.save();

        res.json({ success: true, data: updatedBooking });

    } catch (error) {
        res.status(500).json({ message: "Feiled to update status", error })
    }
};

exports.getAdminMetrics = async(req, res) => {
    try{
        const totalBookings = await Booking.countDocuments();
        const totalTours = await Package.countDocuments();
        const totalHotels = await Hotel.countDocuments();
        const totalInquiries = await Inquiry.countDocuments();
        const totalBlogs = await Blog.countDocuments();
        const totalUsers = await User.countDocuments(); 
      
        // Calculate revenue from confirmed bookings
        const confirmedBookings = await Booking.find({ status: 'Confirmed' });
        const totalRevenue = confirmedBookings.reduce((acc, booking) => acc + booking.totalPrice, 0);

        res.json({
          success: true,
          data: {
            totalBookings,
            totalTours,
            totalHotels,
            totalInquiries,
            totalBlogs,
            totalUsers,
            totalRevenue,
          },
        });
    }catch(err){
        console.log(err?.response?.data?.message);
        res.status(500).json({ success: false, message: 'Error fetching metrics', error: err.message });
    }
};

exports.searchBooking = async (req, res) => {
try {
    
    const {search, fullName, page = 1, limit = 10} = req.query;
    
    const filter = {};
    
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: "i" } },
      ];
    }
    
    
    const booking = await Booking.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

res.status(200).json(booking);
console.log(req.query);


} catch (error) {
    res.status(500).json({message:"get error", error:error.message})
}   
}