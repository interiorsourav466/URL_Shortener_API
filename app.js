const express = require("express");
const app = express();
const cors = require("cors");
const urlRouter = require("./routes/urlRoutes");
const authRouter = require("./routes/authRoutes");
const analyticsRouter = require("./routes/analyticsRoutes");

app.use(express.json());
app.use(cors());

app.use("/api/auth",authRouter)
app.use("/api/url",urlRouter)
app.use("/api/url",analyticsRouter)


app.get("/", (req, res) => {
  res.status(200).json({
    msg: "The shortener api is running",
  });
});

module.exports = app;
