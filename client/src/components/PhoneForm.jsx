// PhoneForm.jsx
import { useState } from "react";
import axios from "axios";
import { Smartphone, Upload, Calculator } from 'lucide-react';

const PhoneForm = () => {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    ram: "",
    storage: "",
    cameraMP: "",
    batteryMAH: "",
    yearOfBuy: "",
    buyPrice: ""
  });

  const [image, setImage] = useState(null);
  const [predictedPrice, setPredictedPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPredictedPrice(null);
try {
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    if (image) {
      data.append("image", image);
    }

    const res = await axios.post(
      `${import.meta.env.VITE_APP_API_URL}/api/phone/predict`,
      data
    );
    // Store the whole object: { predictedPrice: 12345, condition: {...}, imageUrl: ... }
    // But wait, the backend sends { predictedPrice: price, ... }
    // The state predictedPrice is used as an object in the render Update above?
    // Let's modify the state to hold the whole response or map it correctly.
    // Based on my previous React edit: 
    // PKR {predictedPrice.price?.toLocaleString() || predictedPrice.toLocaleString()}
    // So I can set it to the whole data object if I want

    setPredictedPrice({
      price: res.data.predictedPrice,
      condition: res.data.condition,
      imageUrl: res.data.imageUrl
    });
  } catch (error) {
    console.error("Prediction failed", error);
    alert("Prediction failed. Please try again.");
  } finally {
    setLoading(false);
  }
};

const clearForm = () => {
  setFormData({
    brand: "",
    model: "",
    ram: "",
    storage: "",
    cameraMP: "",
    batteryMAH: "",
    yearOfBuy: "",
    buyPrice: ""
  });
  setImage(null);
  setImagePreview(null);
  setPredictedPrice(null);
};

return (
  <div className="space-y-6">
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        {/* Left Column */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Brand *
            </label>
            <select
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value="">Select Brand</option>
              <option value="Samsung">Samsung</option>
              <option value="Apple">Apple</option>
              <option value="Xiaomi">Xiaomi</option>
              <option value="OnePlus">OnePlus</option>
              <option value="Realme">Realme</option>
              <option value="Oppo">Oppo</option>
              <option value="Vivo">Vivo</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Model Name *
            </label>
            <input
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              required
              placeholder="e.g., Galaxy S21, iPhone 13, Redmi Note 10"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            <p className="text-xs text-gray-500 mt-1">
              Enter the exact model name for better accuracy
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              RAM *
            </label>
            <select
              name="ram"
              value={formData.ram}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value="">Select RAM</option>
              <option value="2">2 GB</option>
              <option value="3">3 GB</option>
              <option value="4">4 GB</option>
              <option value="6">6 GB</option>
              <option value="8">8 GB</option>
              <option value="12">12 GB</option>
              <option value="16">16 GB</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Storage *
            </label>
            <select
              name="storage"
              value={formData.storage}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value="">Select Storage</option>
              <option value="32">32 GB</option>
              <option value="64">64 GB</option>
              <option value="128">128 GB</option>
              <option value="256">256 GB</option>
              <option value="512">512 GB</option>
              <option value="1024">1 TB</option>
            </select>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Camera *
            </label>
            <select
              name="cameraMP"
              value={formData.cameraMP}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value="">Select Camera</option>
              <option value="8">8 MP</option>
              <option value="12">12 MP</option>
              <option value="16">16 MP</option>
              <option value="32">32 MP</option>
              <option value="48">48 MP</option>
              <option value="64">64 MP</option>
              <option value="108">108 MP</option>
              <option value="200">200 MP</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Battery *
            </label>
            <select
              name="batteryMAH"
              value={formData.batteryMAH}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value="">Select Battery</option>
              <option value="2000">2000 mAh</option>
              <option value="3000">3000 mAh</option>
              <option value="4000">4000 mAh</option>
              <option value="4500">4500 mAh</option>
              <option value="5000">5000 mAh</option>
              <option value="6000">6000 mAh</option>
              <option value="7000">7000 mAh</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Purchase Year *
            </label>
            <select
              name="yearOfBuy"
              value={formData.yearOfBuy}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value="">Select Year</option>
              <option value="2018">2018</option>
              <option value="2019">2019</option>
              <option value="2020">2020</option>
              <option value="2021">2021</option>
              <option value="2022">2022</option>
              <option value="2023">2023</option>
              <option value="2024">2024</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Original Price *
            </label>
            <select
              name="buyPrice"
              value={formData.buyPrice}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value="">Select Price Range</option>
              <option value="10000">Below PKR 10,000</option>
              <option value="15000">PKR 10,000 – PKR 15,000</option>
              <option value="20000">PKR 15,000 – PKR 20,000</option>
              <option value="30000">PKR 20,000 – PKR 30,000</option>
              <option value="40000">PKR 30,000 – PKR 40,000</option>
              <option value="50000">PKR 40,000 – PKR 50,000</option>
              <option value="75000">PKR 50,000 – PKR 75,000</option>
              <option value="100000">PKR 75,000 – PKR 100,000</option>
              <option value="150000">Above PKR 100,000</option>
            </select>
          </div>
        </div>
      </div>

      {/* Image Upload Section */}
      <div className="pt-2">
        <div className="bg-gray-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Phone Condition Assessment
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Image *
              </label>
              <div className="mt-1 flex items-center justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-blue-500 transition bg-white">
                <div className="space-y-2 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500">
                      <span>Upload a photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        required
                        className="sr-only"
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                </div>
              </div>
            </div>

            {/* Image Preview with Condition Info */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image Preview
              </label>
              <div className="space-y-3">
                <div className="relative w-full h-40 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Phone preview"
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <Smartphone className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Upload image to preview</p>
                    </div>
                  )}
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-xs text-blue-700">
                    💡 <span className="font-medium">Tip:</span> Upload clear photos from multiple angles for better condition assessment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg hover:shadow-xl"
        >
          {loading ? (
            <>
              <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Predicting...
            </>
          ) : (
            <>
              <Calculator className="h-5 w-5" />
              Predict Resale Price
            </>
          )}
        </button>

        <button
          type="button"
          onClick={clearForm}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition hover:shadow-md"
        >
          Clear All
        </button>
      </div>
    </form>

    {/* Prediction Result */}
    {predictedPrice && (
      <div className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl shadow-lg">
        <div className="text-center">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
            <Smartphone className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Estimated Resale Value
          </h3>
          <div className="text-4xl font-bold text-green-600 mb-2">
            PKR {predictedPrice.price?.toLocaleString() || predictedPrice.toLocaleString()}
          </div>
          {/* Handle both object structure or direct value if simple number returned */}

          {predictedPrice.condition && (
            <div className="mt-2 mb-4 inline-block px-4 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              Condition: {predictedPrice.condition.label}
            </div>
          )}


          {/* Additional Details */}
          <div className="grid grid-cols-2 gap-4 mb-4 mt-6">
            <div className="text-center p-3 bg-white rounded-lg border">
              <p className="text-sm text-gray-600">Model</p>
              <p className="font-semibold text-gray-900">{formData.model}</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg border">
              <p className="text-sm text-gray-600">Brand</p>
              <p className="font-semibold text-gray-900">{formData.brand}</p>
            </div>
          </div>

          <p className="text-gray-600 mb-4">
            Based on current market trends and phone condition
          </p>

          <div className="mt-6 flex gap-4 justify-center">
            <button className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition shadow hover:shadow-md">
              Save Estimate
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition shadow hover:shadow-md">
              Compare Prices
            </button>
            <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">
              Share Result
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);
};

export default PhoneForm;