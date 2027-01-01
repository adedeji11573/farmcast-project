const express=require("express")
const { registerUser, loginUser, getProfile, updateProfile} = require("../controllers/user.controller")
const verifyToken = require("../middleware/auth.middleware")
const router=express.Router()

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/profile", verifyToken, getProfile)
router.put("/profile", verifyToken, updateProfile)
module.exports=router;

