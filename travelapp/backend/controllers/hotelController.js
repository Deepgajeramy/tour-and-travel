const Hotel = require('../models/hotel');
const { uploadToCloudinary } = require("../config/cloudinary");

//create hotel
exports.createHotel = async (req,res)=>{
    try {
        const {name,description,priceperday,state,location,building,note,environment} = req.body;

        if (!req.files || req.files.length === 0 ) {
            return res.status(400).json({
                message: "At least one image required !",
            })
        }

        // Upload images to Cloudinary
    const uploadedImages = await Promise.all(
      req.files.map(async (file) => {
        const result = await uploadToCloudinary(file.buffer);
        return result.secure_url;
      })
    );

        priceperday === Number(priceperday);
        building === Number(building);

        const hotel = new Hotel({
            name,
            description,
            priceperday,
            state,
            location,
            building,
            environment,
            note,
            images : uploadedImages,
        })

        await hotel.save();

        res.status(201).json({
            message: "Hotel Created sucessfully",
            data: hotel,
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Failed to create Hotel",
            error:error.message
        })
    }
}

//fatch all hotel
exports.getAllHotels = async(req,res)=>{
    try {
        const hotel = await Hotel.find();

         res.status(200).json({
            message: "Hotel Get Sucessfully",
            data: hotel,
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Failed to get hotels",
            error:error.message
        })
    }
}

//fetch single hotel
exports.getHotelById = async (req,res)=>{
    try {
        const {id} = req.params;
        const hotel = await Hotel.findById(id);

        if(!hotel){
            return res.status(404).json({
                message:"Hotel not found"
            })
        }

        res.status(200).json({
            message: "Hotel get successfully",
            data: hotel,
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Failed to get hotel",
            error:error.message
        })
    }
}

// update single hotel
exports.updateHotel = async (req,res)=>{
    try {
        const {id} = req.params;
        const {name,description,priceperday,state,location,building,note,environment}= req.body;

        priceperday === Number(priceperday);
        building === Number(building);

        const updateHotel = {
            name,
            description,
            priceperday,
            state,
            location,
            building,
            note,
            environment,
        }

        if (req.files && req.files.length > 0) {
            const uploadedImages = await Promise.all(
            req.files.map(async (file) => {
                const result = await uploadToCloudinary(file.buffer);
                return result.secure_url;
            })
        );

      updateHotel.images = uploadedImages;
    }

        const hotel = await Hotel.findByIdAndUpdate(id, updateHotel, {
            new: true,
            runValidators: true
        })

        if (!hotel) {
            return res.status(404).json({
                message: "Hotel Not Found",
            })
        }
        res.status(200).json({
            message: "Hotel Updated successfully",
            data: hotel,
        })

        
    } catch (error) {
        res.status(500).json({
            message:"Failed to update hotel",
            error:error.message
        })
    }
}

// deletesinglehotel
exports.deleteHotel = async(req,res)=>{
    try {
        const { id } = req.params;
        const hotel = await Hotel.findByIdAndDelete(id);

        if (!hotel) {
            return res.status(404).json({
                message: " Hotel Not Found",
            })
        }

        res.status(200).json({
            message: "Hotel Deleted successfully",
            data: hotel,
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Failed to delete hotel",
            error:error.message
        })
    }
}

exports.searchHotels = async (req, res) => {
try {
    
    const {search, name, environment, state, maxprice, page = 1, limit = 10} = req.query;
    
    const filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { environment: { $regex: search, $options: "i" } },
        { state: { $regex: search, $options: "i" } },
      ];
    }
    
    if (name) {
      filter.name = name;
    }
    

    if (environment) {
      filter.environment = environment;
    }
    
    if (state) {
      filter.state = state;
    }
    
    if (maxprice) {
        filter.priceperday = {
        $lte: Number(maxprice),
  };
}
    
    const hotel = await Hotel.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

res.status(200).json(hotel);
console.log(req.query);


} catch (error) {
    res.status(500).json({message:"get error", error:error.message})
}   
}