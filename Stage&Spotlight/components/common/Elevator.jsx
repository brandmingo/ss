import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUp } from 'lucide-react';

const Elevator = () => {
  const [isVisible, setIsVisible] = useState(false);
  const trackRef = useRef(null);
  const carRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      
      // Calculate scroll percentage
      const totalScrollable = scrollHeight - clientHeight;
      const scrollPercentage = scrollTop / totalScrollable;

      // Calculate car travel distance
      if (trackRef.current && carRef.current) {
        const trackHeight = trackRef.current.clientHeight;
        const carHeight = carRef.current.clientHeight;
        const maxTravel = trackHeight - carHeight;
        
        gsap.to(carRef.current, {
          y: scrollPercentage * maxTravel,
          duration: 0.1,
          ease: "none"
        });
      }

      // Toggle visibility
      setIsVisible(scrollTop > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLaunch = () => {
    // Disable clicks during launch
    const car = carRef.current;
    
    gsap.to(car, {
      y: 0,
      scaleY: 1.5,
      scaleX: 0.8,
      duration: 0.5,
      ease: "back.out(2)",
      onComplete: () => {
        gsap.to(car, { scaleY: 1, scaleX: 1, duration: 0.2 });
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`stage-elevator ${isVisible ? 'is-visible' : ''}`} onClick={handleLaunch}>
      <div className="elevator-label">LIFT</div>
      <div className="elevator-track" ref={trackRef}>
        <div className="elevator-car" ref={carRef}>
          <ArrowUp className="elevator-arrow" />
        </div>
      </div>
    </div>
  );
};

export default Elevator;