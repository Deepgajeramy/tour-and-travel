const Package = require('../models/package');
const { uploadToCloudinary } = require("../config/cloudinary");

//create package
exports.createPackage = async (req, res) => {
    try {
        const {
            name,
            description,
            startdate,
            enddate,
            totaldays,
            totalnight,
            maxGroupSize,
            priceperperson,
            priceperday,
            environment,
            location
        } = req.body;

        // Upload images to Cloudinary
        const uploadedImages = await Promise.all(
            req.files.map(async (file) => {
            const result = await uploadToCloudinary(file.buffer);
            return result.secure_url;
        })
        )

        const newPackage = new Package({
            name,
            description,
            startdate: startdate,
            enddate: enddate,
            totaldays: Number(totaldays),
            totalnight: Number(totalnight),
            priceperperson: Number(priceperperson),
            priceperday: Number(priceperday),
            location,
            maxGroupSize,
            environment,
            images:uploadedImages,
        });

        await newPackage.save();

        res.status(201).json({
            message: "Package Created Successfully",
            data: newPackage
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create package",
            error: error.message
        });
    }
};

//fatch all package
exports.getAllPackages = async (req, res) => {
    try {
        const package = await Package.find();

        res.status(200).json({
            message: "Package Get Sucessfully",
            data: package,
        })

    } catch (error) {
        res.status(500).json({
            message: "Failed to get packages",
            error: error.message
            
        })
    }

}

//fetch single package
exports.getPackageById = async (req, res) => {
    try {

        const { id } = req.params;

        const singlePackage = await Package.findById(id);

        if (!singlePackage) {
            return res.status(404).json({
                message: "Package not found"
            });
        }

        res.status(200).json({
            message: "Package get successfully",
            data: singlePackage
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to get package",
            error: error.message
        });
    }
};

// update single package
exports.updatePackage = async (req, res) => {
    try {

        const { id } = req.params;

        const {
            name,
            description,
            startdate,
            enddate,
            totaldays,
            totalnight,
            maxGroupSize,
            priceperperson,
            priceperday,
            location,
            environment
        } = req.body;
        
        const updateData = {
            name,
            description,
            startdate: startdate,
            enddate: enddate,
            totaldays: Number(totaldays),
            totalnight: Number(totalnight),
            priceperperson: Number(priceperperson),
            priceperday: Number(priceperday),
            location,
            maxGroupSize,
            environment,
        };

        if (req.files && req.files.length > 0) {
            const uploadedImages = await Promise.all(
            req.files.map(async (file) => {
                const result = await uploadToCloudinary(file.buffer);
                return result.secure_url;
            })
        );

        updateData.images = uploadedImages; 
    }

        const updatedPackage = await Package.findByIdAndUpdate(
            id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedPackage) {
            return res.status(404).json({
                message: "Package not found"
            });
        }

        res.status(200).json({
            message: "Package Updated Successfully",
            data: updatedPackage
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update package",
            error: error.message
        });
    }
};

// deletesinglepackage
exports.deletePackage = async (req, res) => {
    try {

        const { id } = req.params;

        const deletedPackage = await Package.findByIdAndDelete(id);

        if (!deletedPackage) {
            return res.status(404).json({
                message: "Package not found"
            });
        }

        res.status(200).json({
            message: "Package Deleted Successfully",
            data: deletedPackage
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete package",
            error: error.message
        });
    }
};

exports.searchPackages = async (req, res) => {
try {
    
    const {search, name, environment, maxGroupSize, budget, page = 1, limit = 10} = req.query;
    
    const filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { environment: { $regex: search, $options: "i" } },
      ];
    }
    
    if (name) {
      filter.name = name;
    }
    
    if (environment) {
      filter.environment = environment;
    }
    
    if (maxGroupSize) {
      filter.maxGroupSize = Number(maxGroupSize);
    }
    
    if (budget) {
       filter.priceperperson = {
       $lte: Number(budget),
  };
}
    
    const packages = await Package.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

res.status(200).json(packages);

} catch (error) {
    res.status(500).json({message:"get error", error:error.message})
}   
}
