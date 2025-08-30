import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { featuresData } from '../data/featureData';
import { useScrollProgress } from '../hooks/useScrollProgress';
import './FeatureShowcase.css';

const FeatureShowcase = () => {
  const {
    activeFeature,
    setActiveFeature,
    isSticky,
    sectionRef
  } = useScrollProgress(featuresData.length);

  const currentFeature = featuresData.find(f => f.id === activeFeature) || featuresData[0];

  const handlePrevFeature = () => {
    setActiveFeature(prev => prev > 1 ? prev - 1 : featuresData.length);
  };

  const handleNextFeature = () => {
    setActiveFeature(prev => prev < featuresData.length ? prev + 1 : 1);
  };

  const handleFeatureClick = (featureId) => {
    setActiveFeature(featureId);
  };

  return (
    <section 
      ref={sectionRef}
      className={`feature-showcase ${isSticky ? 'sticky' : ''}`}
    >
      <div className="feature-showcase__container">
        {}
        <div className="feature-showcase__content">
          <div className="feature-showcase__header">
            <span className="feature-showcase__number">
              {currentFeature.number} -
            </span>
            <h2 className="feature-showcase__title">
              {currentFeature.title}
            </h2>
          </div>

          <ul className="feature-showcase__description">
            {currentFeature.description.map((point, index) => (
              <li key={index} className="feature-showcase__point">
                {point}
              </li>
            ))}
          </ul>

          <div className="feature-showcase__navigation">
            <button 
              onClick={handlePrevFeature}
              className="feature-showcase__nav-btn"
              aria-label="Previous feature"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNextFeature}
              className="feature-showcase__nav-btn"
              aria-label="Next feature"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {}
        <div className="feature-showcase__phone">
          <div className="iphone-mockup">
            <div className="iphone-mockup__bezel">
              <div className="iphone-mockup__notch"></div>
              <div 
                className="iphone-mockup__screen"
                style={{ background: currentFeature.gradient }}
              ></div>
            </div>
          </div>
        </div>

        {}
        <div className="feature-showcase__sidebar">
          <h3 className="feature-showcase__sidebar-title">
            Feature Showcase
          </h3>
          
          <div className="feature-showcase__list">
            {featuresData.map((feature) => (
              <button
                key={feature.id}
                onClick={() => handleFeatureClick(feature.id)}
                className={`feature-showcase__item ${
                  activeFeature === feature.id ? 'active' : ''
                }`}
              >
                <div className="feature-showcase__indicator"></div>
                <span className="feature-showcase__label">
                  Feature {feature.id} : {feature.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;