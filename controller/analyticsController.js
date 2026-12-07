const URL = require("../models/urlModel");

const getUrlAnalytics = async (req, res) => {
  try {
    const { id } = req.params;

    const url = await URL.findOne({
      _id: id,
      userId: req.user.id,
    }).select("originalUrl shortCode clicks createdAt expiresAt");
    if (!url) {
      return res.status(404).json({
        success: false,
        msg: "URL not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: url,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
module.exports=getUrlAnalytics