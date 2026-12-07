const express = require("express");
const router = express.Router();
const getUrlAnalytics = require("../controller/analyticsController");
const authMiddleware = require("../middleware/authMiddleware");


router.get("/:id/analytics", authMiddleware, getUrlAnalytics);

module.exports=router