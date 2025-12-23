// App.jsx or Layout.jsx
import React from 'react';
import { Phone, TrendingUp, Shield, Clock } from 'lucide-react';
import PhoneForm from './components/PhoneForm.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import FeatureCard from './components/FeatureCard.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Testimonials from './components/Testimonials.jsx';

const App = () => {
  const features = [
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "AI-Powered Predictions",
      description: "Advanced machine learning algorithms for accurate price estimation"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Trusted Results",
      description: "Backed by market data and real transaction analysis"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Instant Estimates",
      description: "Get your phone's resale value in seconds"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Know Your Phone's
              <span className="text-blue-600"> True Value</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get accurate resale price predictions for your smartphone using AI-powered analysis
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">

             {/* Features */}
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <FeatureCard key={index} {...feature} />
                ))}
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Why Choose SmartResale?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <div className="h-2 w-2 bg-blue-600 rounded-full mt-2"></div>
                    <span className="text-gray-600">✓ Market data from thousands of transactions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-2 w-2 bg-blue-600 rounded-full mt-2"></div>
                    <span className="text-gray-600">✓ Image analysis for condition assessment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="h-2 w-2 bg-blue-600 rounded-full mt-2"></div>
                    <span className="text-gray-600">✓ Regular algorithm updates for accuracy</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form Section */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Phone className="h-8 w-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-800">Phone Details</h2>
              </div>
              <PhoneForm />
            </div>

           
          </div>
        </div>
      </section>

      <HowItWorks />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default App;