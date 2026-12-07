const mongoose = require("mongoose");

const urlModel = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true,
  },
  shortCode: {
    type: String,
    required:true,
    unique: true,
  },
  clicks: {
    type: Number,
    default:0,
  },
  expiresAt: {
    type: Date,
    default:null,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    default:null,  
  },
  
},{
     timestamps:true
});
const URL=mongoose.model("URL",urlModel)
module.exports=URL