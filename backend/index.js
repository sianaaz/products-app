require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db.js");

const productRoutes = require("./routes/productRoutes.js");
const authRoutes = require("./routes/authRoutes.js");

const app = express();

//middleware
app.use(cors());
app.use(express.json());

app.use("/products", productRoutes)
app.use("/auth", authRoutes);

//server
app.listen(5050, () => {
  console.log("Server is running on port 5050");
});
