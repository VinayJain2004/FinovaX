import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-primary p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-black mb-8 text-primary">Privacy Policy</h1>
        <p className="text-lg text-text-muted mb-6 leading-relaxed">
          At FinovaX, we take your privacy very seriously. This policy explains how we collect, use, and protect your data.
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-4">1. Information Collection</h2>
        <p className="text-text-muted mb-4">
          We collect personal information that you provide to us, such as your name, email address, and trading preferences when you register on our platform.
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-4">2. Use of Data</h2>
        <p className="text-text-muted mb-4">
          Your data is used to provide you with personalized AI-driven market insights and improve our services.
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-4">3. Data Security</h2>
        <p className="text-text-muted mb-4">
          We implement a variety of security measures to maintain the safety of your personal information.
        </p>
      </div>
    </div>
  );
}
