const express=require("express")
const { getDates, saveDate, updateNote, deleteDate} = require("../controllers/date.controller")
const verifyToken = require("../middleware/auth.middleware")
const router=express.Router()

router.get("/dates", verifyToken, getDates)
router.post("/dates", verifyToken, saveDate)
router.patch("/dates/:id", verifyToken, updateNote)
router.delete("/dates/:id", verifyToken, deleteDate)
module.exports=router;