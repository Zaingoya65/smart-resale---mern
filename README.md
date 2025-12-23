# 📱 SmartResale - AI-Powered Phone Price Predictor

[![React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green.svg)](https://expressjs.com/)
[![Machine Learning](https://img.shields.io/badge/ML-Linear%20Regression-orange.svg)](https://github.com/mljs/regression)
[![License](https://img.shields.io/badge/License-ISC-yellow.svg)](LICENSE)

> An intelligent web application that predicts smartphone resale prices using machine learning algorithms, image analysis, and real-time market data.

![SmartResale Banner](https://img.shields.io/badge/SmartResale-AI%20Price%20Prediction-blue?style=for-the-badge)

## 🌟 Overview

**SmartResale** is a full-stack web application designed to help users determine the accurate resale value of their smartphones. By leveraging machine learning algorithms and analyzing multiple factors including device specifications, condition, brand value, and age, SmartResale provides instant, data-driven price predictions.

### 🎯 Key Features

- **🤖 AI-Powered Price Prediction** - Multivariate linear regression model trained on real market data
- **📸 Image-Based Condition Assessment** - Upload phone images for automated condition scoring
- **🏷️ Brand Premium Recognition** - Intelligent brand value encoding (Apple, Samsung, OnePlus, etc.)
- **📊 Active Learning System** - Continuously improves predictions by logging new data
- **☁️ Cloud Image Storage** - Cloudinary integration for secure image management
- **⚡ Real-Time Predictions** - Instant price estimates in seconds
- **📱 Responsive Design** - Beautiful, modern UI that works on all devices
- **🔄 Self-Improving Model** - Automatically retrains with new prediction data

## 🏗️ Architecture

### Technology Stack

#### Frontend
- **React 19.2.0** - Modern UI library with React Compiler optimization
- **Vite 7.2.4** - Lightning-fast build tool and dev server
- **Lucide React** - Beautiful, consistent icon system
- **Axios** - HTTP client for API communication
- **CSS3** - Custom styling with gradient designs

#### Backend
- **Node.js** - JavaScript runtime
- **Express 5.2.1** - Fast, minimalist web framework
- **ml-regression-multivariate-linear** - Machine learning library
- **Cloudinary** - Cloud-based image management
- **Multer** - File upload middleware
- **CSV Parser** - Dataset management
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variable management

### Machine Learning Model

The application uses a **Multivariate Linear Regression** model that considers:

1. **Device Specifications**
   - RAM (2GB - 16GB)
   - Storage (32GB - 1TB)
   - Camera Resolution (8MP - 200MP)
   - Battery Capacity (2000mAh - 7000mAh)

2. **Temporal Factors**
   - Age of device (calculated from purchase year)
   - Original purchase price

3. **Condition Assessment**
   - Image-based condition score (0.0 - 1.0)
   - Condition labels: Flawless, Excellent, Very Good, Good, Fair

4. **Brand Premium Adjustment**
   - Apple/iPhone: 3.0x multiplier (+15% premium)
   - Samsung Flagship: 2.8x multiplier
   - Google Pixel: 2.5x multiplier
   - OnePlus: 2.4x multiplier
   - Samsung Mid-range: 2.2x multiplier
   - Xiaomi/Redmi/Poco: 1.5x multiplier
   - Others: 1.0x baseline

## 📂 Project Structure

```
smart-resale/
├── client/                      # Frontend React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── PhoneForm.jsx   # Main prediction form
│   │   │   ├── Header.jsx      # Navigation header
│   │   │   ├── Footer.jsx      # Footer component
│   │   │   ├── FeatureCard.jsx # Feature display cards
│   │   │   ├── HowItWorks.jsx  # Process explanation
│   │   │   └── Testimonials.jsx # User testimonials
│   │   ├── App.jsx             # Main application component
│   │   ├── main.jsx            # React entry point
│   │   └── index.css           # Global styles
│   ├── package.json
│   └── vite.config.js
│
├── server/                      # Backend Express application
│   ├── routes/
│   │   └── phoneRoutes.js      # API endpoints
│   ├── utils/
│   │   └── pricePredictor.js   # ML model & prediction logic
│   ├── data/
│   │   └── phone_dataset.csv   # Training dataset
│   ├── uploads/                # Temporary file storage
│   ├── index.js                # Server entry point
│   ├── verify_improvement.js   # Model testing script
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Cloudinary Account** (for image storage)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/smart-resale.git
   cd smart-resale
   ```

2. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure Environment Variables**

   Create `.env` file in the `server` directory:
   ```env
   PORT=5000
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

   Create `.env` file in the `client` directory:
   ```env
   VITE_APP_API_URL=http://localhost:5000
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd server
   npm run dev
   ```
   Server will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd client
   npm run dev
   ```
   Client will run on `http://localhost:5173`

3. **Access the Application**
   Open your browser and navigate to `http://localhost:5173`

## 📊 API Endpoints

### POST `/api/phone/predict`

Predicts the resale price of a smartphone.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body Parameters:
  ```javascript
  {
    brand: string,        // e.g., "Samsung", "Apple"
    model: string,        // e.g., "Galaxy S21", "iPhone 13"
    ram: number,          // in GB
    storage: number,      // in GB
    cameraMP: number,     // in megapixels
    batteryMAH: number,   // in mAh
    yearOfBuy: number,    // purchase year
    buyPrice: number,     // original price in PKR
    image: File           // phone image
  }
  ```

**Response:**
```json
{
  "success": true,
  "predictedPrice": 55000,
  "imageUrl": "https://res.cloudinary.com/...",
  "condition": {
    "score": "0.91",
    "label": "Excellent"
  }
}
```

## 🧠 How It Works

1. **User Input** - User fills out phone specifications and uploads an image
2. **Image Upload** - Image is uploaded to Cloudinary for storage
3. **Condition Analysis** - System analyzes image to determine condition score
4. **Feature Engineering** - Calculates device age and brand premium
5. **ML Prediction** - Multivariate linear regression model predicts base price
6. **Price Adjustment** - Applies brand premium multipliers
7. **Active Learning** - Logs prediction data to CSV for future model improvement
8. **Result Display** - Shows predicted price with condition details

## 📈 Model Training

The model is trained on a comprehensive dataset (`phone_dataset.csv`) containing:
- 20+ real-world phone samples
- Multiple brands (Samsung, Apple, Xiaomi, OnePlus, etc.)
- Various price ranges (PKR 15,000 - PKR 250,000)
- Different conditions and ages

The model automatically retrains when:
- Server starts
- New prediction data is logged
- Dataset is manually updated

## 🎨 UI/UX Features

- **Modern Gradient Design** - Eye-catching blue gradient theme
- **Responsive Layout** - Works seamlessly on mobile, tablet, and desktop
- **Real-time Preview** - Image preview before upload
- **Loading States** - Smooth loading animations during prediction
- **Result Cards** - Beautiful display of prediction results
- **Form Validation** - Client-side validation for all inputs
- **Clear Feedback** - Helpful tips and error messages

## 🔮 Future Enhancements

- [ ] Integration with real computer vision API for accurate condition assessment
- [ ] Support for more phone brands and models
- [ ] Price comparison with online marketplaces
- [ ] Historical price trends and analytics
- [ ] User authentication and saved predictions
- [ ] Mobile app (React Native)
- [ ] Advanced ML models (Random Forest, Neural Networks)
- [ ] Market demand analysis
- [ ] Seller recommendations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Zain Ul Abideen**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Machine Learning algorithms powered by [mljs](https://github.com/mljs)
- Icons by [Lucide](https://lucide.dev)
- Image hosting by [Cloudinary](https://cloudinary.com)
- Built with [React](https://reactjs.org) and [Express](https://expressjs.com)

---

⭐ **Star this repository if you find it helpful!**
