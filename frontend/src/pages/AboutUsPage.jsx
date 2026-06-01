import React from 'react';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-primary p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-black mb-8 text-primary">About Us</h1>
        <p className="text-lg text-text-muted mb-6 leading-relaxed">
          FinovaX is a revolutionary fintech platform designed to empower retail traders in India with institutional-grade quantitative analytics and machine learning tools.
        </p>
        <p className="text-lg text-text-muted mb-6 leading-relaxed">
          Our mission is to democratize algorithmic trading and provide everyone with the data they need to outsmart the market. Built by a team of visionary quants and engineers, FinovaX leverages the power of AI to supercharge your trading journey.
        </p>
      </div>
    </div>
  );
}
