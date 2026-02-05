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
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
          {/* Left Column */}
          <div>
            <div className="form-group">
              <label className="form-label">Brand *</label>
              <select
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                required
                className="form-control"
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

            <div className="form-group">
              <label className="form-label">Model Name *</label>
              <input
                type="text"
                name="model"
                value={formData.model}
                onChange={handleChange}
                required
                placeholder="e.g., Galaxy S21"
                className="form-control"
              />
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                Enter the exact model name for better accuracy
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">RAM *</label>
              <select
                name="ram"
                value={formData.ram}
                onChange={handleChange}
                required
                className="form-control"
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

            <div className="form-group">
              <label className="form-label">Storage *</label>
              <select
                name="storage"
                value={formData.storage}
                onChange={handleChange}
                required
                className="form-control"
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
          <div>
            <div className="form-group">
              <label className="form-label">Camera *</label>
              <select
                name="cameraMP"
                value={formData.cameraMP}
                onChange={handleChange}
                required
                className="form-control"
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

            <div className="form-group">
              <label className="form-label">Battery *</label>
              <select
                name="batteryMAH"
                value={formData.batteryMAH}
                onChange={handleChange}
                required
                className="form-control"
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

            <div className="form-group">
              <label className="form-label">Purchase Year *</label>
              <select
                name="yearOfBuy"
                value={formData.yearOfBuy}
                onChange={handleChange}
                required
                className="form-control"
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

            <div className="form-group">
              <label className="form-label">Original Price *</label>
              <select
                name="buyPrice"
                value={formData.buyPrice}
                onChange={handleChange}
                required
                className="form-control"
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
        <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '16px', padding: '24px', marginBottom: '32px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Upload size={20} color="var(--primary-light)" />
            Phone Condition Assessment
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            <div>
              <label className="form-label">Phone Image *</label>
              <div style={{
                border: '2px dashed rgba(255,255,255,0.2)',
                borderRadius: '12px',
                padding: '40px',
                textAlign: 'center',
                transition: 'border-color 0.3s',
                cursor: 'pointer',
                background: 'rgba(0,0,0,0.2)'
              }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
              >
                <label style={{ cursor: 'pointer', display: 'block' }}>
                  <Upload size={40} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
                  <span style={{ display: 'block', color: 'var(--primary-light)', fontWeight: 500 }}>Upload a photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    required
                    style={{ display: 'none' }}
                  />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>PNG, JPG up to 5MB</span>
                </label>
              </div>
            </div>

            {/* Image Preview */}
            <div>
              <label className="form-label">Image Preview</label>
              <div style={{
                height: '160px',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                background: 'rgba(0,0,0,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px',
                overflow: 'hidden'
              }}>
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Phone preview"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                  />
                ) : (
                  <div style={{ textAlign: 'center' }}>
                    <Smartphone size={40} style={{ color: 'rgba(255,255,255,0.1)', marginBottom: '8px' }} />
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Upload image to preview</p>
                  </div>
                )}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--primary-light)' }}>
                💡 <strong>Tip:</strong> clear photos help AI check scratches better
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ flex: 1, opacity: loading ? 0.7 : 1 }}
          >
            {loading ? (
              <>
                <div style={{
                  width: '20px', height: '20px', border: '2px solid white',
                  borderTopColor: 'transparent', borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
                Predicting...
              </>
            ) : (
              <>
                <Calculator size={20} />
                Predict Resale Price
              </>
            )}
          </button>

          <button
            type="button"
            onClick={clearForm}
            className="btn btn-secondary"
          >
            Clear All
          </button>
        </div>
      </form>

      {/* Prediction Result */}
      {predictedPrice && (
        <div className="glass-panel" style={{ marginTop: '40px', padding: '40px', textAlign: 'center', border: '1px solid var(--primary)', boxShadow: '0 0 50px rgba(79, 70, 229, 0.2)' }}>
          <div style={{
            width: '80px', height: '80px', background: 'rgba(52, 211, 153, 0.2)',
            borderRadius: '50%', display: 'flex', alignItems: 'center',
            justifyContent: 'center', margin: '0 auto 24px'
          }}>
            <Smartphone size={40} color="#34D399" />
          </div>

          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '8px' }}>
            Estimated Resale Value
          </h3>

          <div style={{ fontSize: '3.5rem', fontWeight: 800, color: '#34D399', marginBottom: '8px' }}>
            PKR {predictedPrice.price?.toLocaleString() || predictedPrice.toLocaleString()}
          </div>

          {predictedPrice.condition && (
            <span style={{
              display: 'inline-block', padding: '6px 16px', background: 'rgba(52, 211, 153, 0.2)',
              color: '#34D399', borderRadius: '50px', fontWeight: 600, fontSize: '0.9rem', marginBottom: '32px'
            }}>
              Condition: {predictedPrice.condition.label}
            </span>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', maxWidth: '400px', margin: '0 auto 32px' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Model</p>
              <p style={{ fontWeight: 600 }}>{formData.model}</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Brand</p>
              <p style={{ fontWeight: 600 }}>{formData.brand}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button className="btn" style={{ background: '#34D399', color: '#064E3B' }}>Save Estimate</button>
            <button className="btn btn-secondary">Share Result</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhoneForm;