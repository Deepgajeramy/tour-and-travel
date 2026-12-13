const Blog = require('../models/blog');
const { uploadToCloudinary } = require("../config/cloudinary");

//create blog
exports.createBlog = async (req,res)=>{
    try {
        const {name,description,date} = req.body;

        if (!req.files || req.files.length === 0){
            return res.status(400).json({
                message: "At least one image is required"
            });
        }

        // Upload images to Cloudinary
        const uploadedImages = await Promise.all(
            req.files.map(async (file) => {
            const result = await uploadToCloudinary(file.buffer);
            return result.secure_url;
        })
        );

        date === Number(date);

        const blog = new Blog({
            name,
            description,
            date,
            images:uploadedImages,
        })

        await blog.save();

        res.status(201).json({
            message: "Blog Created sucessfully",
            data: blog,
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Failed to create blog",
            error:error.message
        })
    }
}

//fatch all blog
exports.getAllBlogs = async(req,res)=>{
    try {
        const blog = await Blog.find();

         res.status(200).json({
            message: "Blogs Get Sucessfully",
            data: blog,
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Failed to get Blogs",
            error:error.message
        })
    }
}

//fetch single blog
exports.getBlogById = async (req,res)=>{
    try {
        const {id} = req.params;
        const blog = await Blog.findById(id);

        if(!blog){
            return res.status(404).json({
                message:"Blog not found"
            })
        }

        res.status(200).json({
            message: "Blog get successfully",
            data: blog,
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Failed to get blog",
            error:error.message
        })
    }
}

// update single blog
exports.updateBlog = async (req,res)=>{
    try {
        const {id} = req.params;
        const {name,description,date}= req.body;

       date === Number(date);

        const updateBlog = {
            name,
            description,
            date,
        }

        if (req.files && req.files.length > 0) {
            const uploadedImages = await Promise.all(
            req.files.map(async (file) => {
                const result = await uploadToCloudinary(file.buffer);
                return result.secure_url;
            })
        );

        updateBlog.images = uploadedImages; 
    }
        const blog = await Blog.findByIdAndUpdate(id, updateBlog, {
            new: true,
            runValidators: true
        })

        if (!blog) {
            return res.status(404).json({
                message: "Blog Not Found",
            })
        }
        res.status(200).json({
            message: "Blog Updated successfully",
            data: blog,
        })

        
    } catch (error) {
        res.status(500).json({
            message:"Failed to update blog",
            error:error.message
        })
    }
}

// deletesingleblog
exports.deleteBlog = async(req,res)=>{
    try {
        const { id } = req.params;
        const blog = await Blog.findByIdAndDelete(id);

        if (!blog) {
            return res.status(404).json({
                message: " Hotel Not Found",
            })
        }

        res.status(200).json({
            message: "Blog Deleted successfully",
            data: blog,
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Failed to delete blog",
            error:error.message
        })
    }
}

exports.searchBlogs = async (req, res) => {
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
    
    
    const blog = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

res.status(200).json(blog);
console.log(req.query);


} catch (error) {
    res.status(500).json({message:"get error", error:error.message})
}   
}