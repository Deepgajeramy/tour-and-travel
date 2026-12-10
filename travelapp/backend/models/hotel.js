const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true,
    },
    priceperday:{
        type:Number,
        required:true,
    },
    state:{
        type:String,
        required:true,
    },
    location:{
        type:String,
        required:true,
    },
    building:{
        type:String,
        required:true,
    },
    environment:{
        type:String,
        required:true,
    },
    note:{
        type:String,
        required:true,
    },
    images:[
        {
            type:String,
            required:true,
        }
    ] 
}, {
        timstamps:true
})

module.exports = mongoose.model("Hotel", hotelSchema);