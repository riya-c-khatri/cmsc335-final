require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express()
  .set("view engine", "ejs")
  .use(express.static("public"))
  .use(express.urlencoded({ extended: false }))
  .use("/", require("./routes/wishlist"));

mongoose.connect(process.env.MONGO_CONNECTION_STRING).then(() => {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Running on http://localhost:${port}`));
});