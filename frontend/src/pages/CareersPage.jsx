import React from 'react';

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-primary p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-black mb-8 text-primary">Careers</h1>
        <p className="text-lg text-text-muted mb-6 leading-relaxed">
          Join the team that's building the future of algorithmic trading.
        </p>
        <div className="bg-bg-card p-6 rounded-2xl border border-bg-surface mt-8">
          <h2 className="text-2xl font-bold mb-2">No Open Roles Currently</h2>
          <p className="text-text-muted">
            We are currently not hiring for any new positions. Please check back later as we continue to scale our operations!
          </p>
        </div>
      </div>
    </div>
  );
}
