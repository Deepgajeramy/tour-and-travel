const express = require('express');
require("dotenv").config();
const cors = require("cors");
const connectDB = require('./config/db');
const { createAdminIfNotExists } = require('./controllers/userController');

const app = express();
app.use(express.json());
// app.use(cors());
app.use("/uploads", express.static("uploads"));

//start api
app.get("/" , (req,res) =>{
    res.send("Tour And Travel Api Is Running");  
})

app.use(cors({
  origin: [
        "https://tour-and-travel-frontend.onrender.com","https://tour-and-travel-admin.onrender.com"
    ],
  credentials: true
}));

//route
app.use("/api/package", require("./routes/packageRoutes"));
app.use("/api/hotel", require("./routes/hotelRouter"));
app.use("/api/blog", require("./routes/blogRouter"));
app.use("/api/inquiry", require("./routes/inquiryRouter"));
app.use("/api/user" , require("./routes/userRoutes"));
app.use('/api/booking' , require('./routes/bookingRouter'));
app.use('/api/payment', require('./routes/paymentRoutes'));

//connection
connectDB();

//create admin automatic
createAdminIfNotExists();

const port = process.env.PORT || 5000;
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})