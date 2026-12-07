const express=require("express")
const {  getUrlById,
  createUrl,
  getAllUrl,
  updateUrl,
  deleteUrl,
  createPublicUrl,
  redirectUrl, } = require("../controller/urlController")
const authMiddleware = require("../middleware/authMiddleware")

const router=express.Router()

router.post("/public",createPublicUrl)
router.get("/:shortCode",redirectUrl)

router.get("/",authMiddleware,getAllUrl)
router.post("/",authMiddleware,createUrl)

router.get("/:id",authMiddleware,getUrlById)
router.put("/:id",authMiddleware,updateUrl)
router.delete("/:id",authMiddleware,deleteUrl)

module.exports=router