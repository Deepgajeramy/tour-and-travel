const express = require("express");
const{
    createHotel,
    getAllHotels,
    getHotelById,
    updateHotel,
    deleteHotel,
    searchHotels,
} = require("../controllers/hotelController");

const router = express.Router();
const upload = require("../middelware/uploads")

router.post("/create", upload.array("images",3),createHotel);
router.get("/all",getAllHotels);
router.get("/search",searchHotels);
router.get("/:id",getHotelById);
router.put("/:id", upload.array("images",3),updateHotel);
router.delete("/:id",deleteHotel);

module.exports = router;
