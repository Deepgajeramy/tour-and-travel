const express = require('express');
require("dotenv").config();
const cors = require("cors");
const connectDB = require('./config/db');
const { createAdminIfNotExists } = require('./controllers/userController');
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
// app.use(cors());
app.use("/uploads", express.static("uploads"));


const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

//start api
app.get("/" , (req,res) =>{
    res.send("Tour And Travel Api Is Running");  
})

app.use(cors({
  origin: [
        process.env.FRONTEND_URL,
        process.env.ADMIN_URL,
        "http://localhost:5173",
        "http://localhost:5174",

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