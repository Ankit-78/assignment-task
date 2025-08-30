import React from 'react';
import FeatureShowcase from './components/FeatureShowcase';

function App() {
  return (
    <div className="min-h-screen">
      {}
      <div className="hero-section">
        <div className="hero-content text-center">
          <h1>Welcome to Our App</h1>
          <p>Scroll down to explore our amazing features</p>
        </div>
      </div>

      {}
      <FeatureShowcase />

      {}
      <div className="footer-section">
        <div className="footer-content text-center">
          <h2>Ready to Get Started?</h2>
          <p>Experience all these features and more</p>
        </div>
      </div>
    </div>
  );
}

export default App;