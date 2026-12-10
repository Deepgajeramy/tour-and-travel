const { Cashfree } = require("cashfree-pg");
const Booking = require("../models/booking");

//cashfree ke sath backend connect kar raha hei
const cashfree = new Cashfree(
	process.env.CASHFREE_ENV === "production"
		? Cashfree.PRODUCTION
		: Cashfree.SANDBOX,
	process.env.CASHFREE_CLIENT_ID,
	process.env.CASHFREE_CLIENT_SECRET
);

const getBookingForUser = async (bookingId, userId) => {
	const booking = await Booking.findOne({ _id: bookingId, user: userId });
	if (!booking) {
		const error = new Error("Booking not found");
		error.statusCode = 404;
		throw error;
	}
	return booking;
};

exports.createPaymentOrder = async (req, res) => {
	try {
		const { bookingId } = req.body;
		if (!bookingId) {
			return res.status(400).json({ message: "bookingId is required" });
		}

		const booking = await getBookingForUser(bookingId, req.user._id);
		if (booking.paymentStatus === "Paid") {
			return res.status(200).json({ success: false, message: "Booking is already paid" });
		}
		if (!Number.isFinite(booking.totalPrice) || booking.totalPrice <= 0) {
			return res.status(400).json({ success: false, message: "Booking amount must be greater than zero" });
		}

		const orderId = booking.cashfreeOrderId || `booking_${booking._id}_${Date.now()}`;
		const order = await cashfree.PGCreateOrder({
			order_id: orderId,
			order_amount: Number(booking.totalPrice.toFixed(2)),
			order_currency: "INR",
			customer_details: {
				customer_id: String(req.user._id),
				customer_name: booking.fullName,
				customer_email: booking.email,
				customer_phone: booking.phone,
			},
			order_meta: {
				return_url: `${process.env.FRONTEND_URL || "http://localhost:5173"}/payment-status?order_id={order_id}`,
			},
		});

		booking.cashfreeOrderId = orderId;
		await booking.save();

		return res.status(201).json({
			success: true,
			orderId,
			paymentSessionId: order.data.payment_session_id,
			data: order.data,
		});
	} catch (error) {
		return res.status(error.statusCode || 500).json({
			success: false,
			message: error.response?.data?.message || error.message || "Failed to create payment order",
		});
	}
};

exports.verifyPayment = async (req, res) => {
	try {
		const booking = await Booking.findOne({
			user: req.user._id,
			cashfreeOrderId: req.params.orderId,
		});
		if (!booking) {
			return res.status(404).json({ success: false, message: "Payment order not found" });
		}

		const order = await cashfree.PGFetchOrder(booking.cashfreeOrderId);
		const payment = order.data;
		if (payment.order_status === "PAID") {
			booking.paymentStatus = "Paid";
			booking.status = "Confirmed";
			booking.transactionId = payment.cf_order_id || booking.cashfreeOrderId;
			await booking.save();
		}

		return res.json({ success: true, paid: payment.order_status === "PAID", data: payment });
	} catch (error) {
		return res.status(error.statusCode || 500).json({
			success: false,
			message: error.response?.data?.message || error.message || "Failed to verify payment",
		});
	}
};

exports.getOrderStatus = async (req, res) => {
	try {
		const booking = await Booking.findOne({
			user: req.user._id,
			cashfreeOrderId: req.params.orderId,
		});
		if (!booking) {
			return res.status(404).json({ success: false, message: "Payment order not found" });
		}

		const order = await cashfree.PGFetchOrder(booking.cashfreeOrderId);
		return res.json({ success: true, data: order.data });
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: error.response?.data?.message || error.message || "Failed to get order status",
		});
	}
};
