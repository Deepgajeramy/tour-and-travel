const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  bookingType: {
    type: String,
    required: true,
    enum: ['package', 'hotel'],
    default: 'package',
  },
  packageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Package',
    required: false,
  },
  hotelId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hotel',
    required: false,
  },
  travelDate: { type: Date },
  checkInDate: { type: Date },
  checkOutDate: { type: Date },
  guests: {
    type: Number,
    required: true,
    min: [1, 'Must book for at least 1 guest'],
  },
  totalPrice: { type: Number, required: true },
  status: {
    type: String,
    required: true,
    enum: ['Pending', 'Confirmed', 'Cancelled'],
    default: 'Pending'
  },
  fullName: {
    type: String,
    required: [true, 'Please add a billing full name'],
  },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  specialRequests: { type: String },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed'],
    default: 'Pending',
  },
  transactionId: { type: String },
  cashfreeOrderId: { type: String, unique: true, sparse: true },
  
}, { timestamps: true })

module.exports = mongoose.model("Booking", bookingSchema);
