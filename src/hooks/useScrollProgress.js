import { useState, useEffect, useRef } from 'react';

export const useScrollProgress = (featuresLength) => {
  const [activeFeature, setActiveFeature] = useState(1);
  const [isSticky, setIsSticky] = useState(false);
  const sectionRef = useRef(null);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const shouldBeSticky = rect.top <= 100 && rect.bottom > windowHeight;
      setIsSticky(shouldBeSticky);

      if (shouldBeSticky) {
        const scrollProgress = Math.abs(rect.top - 100) / (rect.height - windowHeight);
        const featureIndex = Math.min(
          Math.floor(scrollProgress * featuresLength) + 1,
          featuresLength
        );
        
        if (featureIndex !== activeFeature && featureIndex >= 1 && featureIndex <= featuresLength) {
          setActiveFeature(featureIndex);
        }
      }
    };

    const throttledScroll = () => {
      if (scrollTimeoutRef.current) return;
      scrollTimeoutRef.current = setTimeout(() => {
        handleScroll();
        scrollTimeoutRef.current = null;
      }, 16); 
    };

    window.addEventListener('scroll', throttledScroll);
    return () => {
      window.removeEventListener('scroll', throttledScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [activeFeature, featuresLength]);

  return {
    activeFeature,
    setActiveFeature,
    isSticky,
    sectionRef
  };
};