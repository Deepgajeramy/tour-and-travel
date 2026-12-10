const express = require("express");
const{
    createBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    deleteBlog,
    searchBlogs
} = require("../controllers/blogController");

const router = express.Router();
const upload = require("../middelware/uploads")

router.post("/create", upload.array("images",3),createBlog);
router.get("/all",getAllBlogs);
router.get("/search",searchBlogs);
router.get("/:id",getBlogById);
router.put("/:id", upload.array("images",3),updateBlog);
router.delete("/:id",deleteBlog);

module.exports = router;
