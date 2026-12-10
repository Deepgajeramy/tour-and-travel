const express = require("express");
const{
    createPackage,
    getAllPackages,
    getPackageById,
    updatePackage,
    deletePackage,
    searchPackages
} = require("../controllers/packageController");

const router = express.Router();
const upload = require("../middelware/uploads")

router.post("/create", upload.array("images",3),createPackage);
router.get("/all",getAllPackages);
router.get('/search',searchPackages);
router.get("/:id",getPackageById);
router.put("/:id", upload.array("images",3),updatePackage);
router.delete("/:id",deletePackage);

module.exports = router;
