const express = require("express");
const {
    searchInquiry,
    deleteInquiry,
    updateInquiry,
    getSingleInquiry,
    getAllInquiry,
    createInquiry,
} = require("../controllers/inquiryController");
const { route } = require("./packageRoutes");

const router = express.Router();

router.post("/create", createInquiry);
router.get("/all", getAllInquiry);
router.get("/search", searchInquiry);
router.get("/:id", getSingleInquiry);
router.put("/:id", updateInquiry);
router.delete("/:id", deleteInquiry);

module.exports = router;