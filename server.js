const app = require("./app");
const connectDB = require("./config/connection");

require("dotenv").config();

const PORT = process.env.PORT || 8001;
const serverstart = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server started at port ${PORT}`);
    });
  } catch (error) {
    console.log("Server falied ", error.message);
    process.exit(1);
  }
};
serverstart()