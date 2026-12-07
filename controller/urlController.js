const { randomBytes } = require("crypto");
const URL = require("../models/urlModel");

const createUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        msg: "Please provide the original url",
      });
    }
    const shortCode = randomBytes(3).toString("hex");
    const userId = req.user.id;
    const newUrl = await URL.create({
      originalUrl,
      shortCode,
      userId,
    });
    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;
    return res.status(201).json({
      success: true,
      msg: "Shortener url created successfully",
      data: {
        originalUrl: newUrl.originalUrl,
        shortCode: newUrl.shortCode,
        shortUrl,
        clicks: newUrl.clicks,
      },
    });
  } catch (error) {
    console.log("Create url first", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const createPublicUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        msg: "Please provide the original url",
      });
    }
    const shortCode = randomBytes(3).toString("hex");
    const newUrl = await URL.create({
      originalUrl,
      shortCode,
    });
    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;
    return res.status(201).json({
      success: true,
      msg: "Shortener url created successfully",
      data: {
        originalUrl: newUrl.originalUrl,
        shortCode: newUrl.shortCode,
        shortUrl,
        clicks: newUrl.clicks,
      },
    });
  } catch (error) {
    console.log("Create url first", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;
    const url=await URL.findOne({shortCode})
    if (!url) {
      return res.status(404).json({
        success:false,
        msg:"The short url is not found"
      });
    }
    if(url.expiresAt && url.expiresAt < new Date()){
         return res.status(404).json({
        success:false,
        msg:"The URL has expired"
      });
    }
    await URL.findByIdAndUpdate(url._id,{
        $inc:{
            clicks:1
        }
    })
    return res.redirect(url.originalUrl)
    
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getAllUrl = async (req, res) => {
  try {
    const url = await URL.find({ userId: req.user.id });
    res.status(200).json({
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
const getUrlById = async (req, res) => {
  try {
    const url = await URL.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!url) {
      return res.status(404).json({
        success: false,
        msg: "User not found",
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
const updateUrl = async (req, res) => {
  try {
    const updateUrl = {};
    const { originalUrl } = req.body;
    if (originalUrl !== undefined) updateUrl.originalUrl = originalUrl;
    if (Object.keys(updateUrl).length === 0) {
      return res.status(401).json({
        success: false,
        msg: "Please provide the url",
      });
    }
    const url = await URL.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        originalUrl,
      },
      {
        new: true,
        runValidators: true,
      },
    );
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
const deleteUrl = async (req, res) => {
  try {
    const url = await URL.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!url) {
      return res.status(404).json({
        success: false,
        msg: "URL not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "User deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

module.exports = {
  getUrlById,
  createUrl,
  getAllUrl,
  updateUrl,
  deleteUrl,
  createPublicUrl,
  redirectUrl
};
