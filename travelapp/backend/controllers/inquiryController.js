const Inquiry = require("../models/inquiry");

//createContact(post)
exports.createInquiry = async(req,res)=>{
    try {
        const { name,email,subject,message, status } = req.body;
        
        let inquiry = new Inquiry({
            name,
            email,
            subject,
            message,
            status
        })

        await inquiry.save();
        res.status(201).json({message:"Inquiry created successfully" , data: inquiry})
        
    } catch (error) {
        res.status(500).json({message:"No Crreate inquiry", error:error.message })
    }
}

//getallcontact
exports.getAllInquiry = async(req,res)=>{
try {
    let inquiry = await Inquiry.find();
    res.status(200).json({message:"get all inquiry successfully", data:inquiry})
    
} catch (error) {
        res.status(500).json({message:"failed to get inquiry", error:error.message })
    
}
}

//getSingleInquiry
exports.getSingleInquiry = async(req,res)=>{
try {

    let inquiry = await Inquiry.findById(req.params.id);
    if(!inquiry){
        return 
        res.status(404).json({message:"Inquiry Not Found"})
    }
    res.status(200).json({message:"get single inquiry Successfully", data: inquiry})
    
} catch (error) {
        res.status(500).json({message:"failed to get inquiry", error: error.message })
}
}

// updateInquiry
exports.updateInquiry = async(req,res)=>{
try {
    const {name,email,subject,message, status } = req.body;

    const updatedata = {
        name,email,subject,message, status
    }

    let inquiry = await Inquiry.findByIdAndUpdate(req.params.id , updatedata,{
        new:true,
        runValidators:true
    });
    
    if(!inquiry){
        return res.status(404).json({message:"No inquiry Found"})
    }

    res.status(200).json({message:"Update Single inquiry Successfully", data: inquiry})
    
} catch (error) {
        res.status(500).json({message:"failed to update inquiry", error: error.message })
}
}

//deleteInquiry
exports.deleteInquiry = async(req,res)=>{
try {

    let inquiry = await Inquiry.findByIdAndDelete(req.params.id)
    if(!inquiry){
        return res.status(404).json({message:"No inquiry Found"})
    }

    res.status(200).json({message:"Delete Single inquiry Successfully", data: inquiry})
    
} catch (error) {
        res.status(500).json({message:"failed to delete inquiry", error: error.message })
}
}

exports.searchInquiry = async (req, res) => {
try {
    
    const {search, name, page = 1, limit = 10} = req.query;
    
    const filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        
      ];
    }
    
    if (name) {
      filter.name = name;
    }
    
    
    const inquiry = await Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

res.status(200).json(inquiry);
console.log(req.query);


} catch (error) {
    res.status(500).json({message:"get error", error:error.message})
}   
}