const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true,
    },
    startdate:{
        type:String,
        required:true,
    },
    enddate:{
        type:String,
        required:true,
    },
    totaldays:{
        type:Number,
        required:true,
    },
    totalnight:{
        type:Number,
        required:true,
    },
    priceperperson:{
        type:Number,
        required:true,
    },
    location:{
        type:String,
        required:true,
    },
    environment:{
        type:String,
        required:true,
    },
    maxGroupSize: {
      type: Number,
      required: [true, 'Please add max group size'],
    },
    // ADD 
    priceperday:{
        type:Number,
        required:true,
    },
    images:[
        {
            type:String,
            required:true,
        },
    ]
      
}, 
       { timestamps: true }
)

module.exports = mongoose.model("Package", packageSchema);