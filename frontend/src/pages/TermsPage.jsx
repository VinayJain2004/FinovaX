import React from 'react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-primary p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-black mb-8 text-primary">Terms of Service</h1>
        <p className="text-lg text-text-muted mb-6 leading-relaxed">
          Welcome to FinovaX. By using our platform, you agree to these terms.
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-4">1. Acceptance of Terms</h2>
        <p className="text-text-muted mb-4">
          By accessing and using FinovaX, you accept and agree to be bound by the terms and provision of this agreement.
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-4">2. Trading Risks</h2>
        <p className="text-text-muted mb-4">
          Trading in financial markets involves a high degree of risk. FinovaX is an analytical tool and our AI insights should not be construed as financial advice.
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-4">3. Account Responsibilities</h2>
        <p className="text-text-muted mb-4">
          You are responsible for maintaining the confidentiality of your account and password.
        </p>
      </div>
    </div>
  );
}
