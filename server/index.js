const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const phoneRoutes = require("./routes/phoneRoutes");

dotenv.config();

const app = express();
app.use(cors()); 
// Only use express.json() for non-file routes
app.use(express.json());

app.use("/api/phone", phoneRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
