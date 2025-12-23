// HowItWorks.jsx
import React from 'react';
import { Upload, Cpu, TrendingUp, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Upload className="h-6 w-6" />,
      title: "Enter Details",
      description: "Provide your phone specifications and upload a photo"
    },
    {
      icon: <Cpu className="h-6 w-6" />,
      title: "AI Analysis",
      description: "Our algorithm analyzes market data and image features"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Price Prediction",
      description: "Get accurate resale price based on current market trends"
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Get Results",
      description: "Receive instant estimate with market insights"
    }
  ];

  return (
    <section id="how-it-works" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get your phone's resale value in four simple steps
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/20 to-blue-500/20 -translate-y-1/2"></div>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-blue-100 text-blue-600 mb-4">
                    {step.icon}
                  </div>
                  <div className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white font-bold mb-2">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;