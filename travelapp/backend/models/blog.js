const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true,
        
    },
    date:{
        type:String,
        required:true,
    },
    images:[
        {
            type:String,
            required:true,
        }
    ],      
}, 
{
        timestamps:true,
})

module.exports = mongoose.model("Blog", blogSchema);