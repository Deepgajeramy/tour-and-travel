const mongoose = require("mongoose")

const inquirtSchema  = new mongoose.Schema({
    name:{
        trim:true,
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    subject:{
        type:String,
        required:true,
    },
    message:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        enum : ["New", "Replied", "Archived" ],
        default: "New",
    },
},
{
    timestamps:true,
})
module.exports = mongoose.model("Inquiry", inquirtSchema);