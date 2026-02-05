const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");
require("dotenv").config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Multer setup for temp storage
const upload = multer({ dest: "uploads/" });

router.post("/predict", upload.single("image"), async (req, res) => {
  try {
    console.log("Request body:", req.body);
    console.log("File info:", req.file);

    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image is required" });
    }

    const { predictPrice } = require("../utils/pricePredictor");

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "smartresale"
    });

    // Delete temp file
    fs.unlinkSync(req.file.path);

    // MOCK Image Condition Analysis
    // In a real system, we would send 'result.secure_url' to a Python ML service
    // Here we simulate a condition score based on "analysis"
    // Random score between 0.7 (Fair) and 1.0 (Flawless)
    const conditionScore = (Math.random() * (1.0 - 0.7) + 0.7).toFixed(2);

    let conditionLabel = "Good";
    if (conditionScore > 0.95) conditionLabel = "Flawless";
    else if (conditionScore > 0.85) conditionLabel = "Excellent";
    else if (conditionScore > 0.75) conditionLabel = "Very Good";

    const { brand, model, ram, storage, cameraMP, batteryMAH, yearOfBuy, buyPrice } = req.body;

    const price = await predictPrice({
      brand,
      model,
      ram,
      storage,
      cameraMP,
      batteryMAH,
      yearOfBuy,
      buyPrice,
      conditionScore
    }, result.secure_url);

    res.json({
      success: true,
      predictedPrice: price,
      imageUrl: result.secure_url,
      condition: {
        score: conditionScore,
        label: conditionLabel
      }
    });

  } catch (error) {
    console.error("Prediction error:", error);
    console.error("Error stack:", error.stack);
    console.error("Error message:", error.message);
    res.status(500).json({ success: false, message: "Prediction failed", error: error.message });
  }
});

module.exports = router;
