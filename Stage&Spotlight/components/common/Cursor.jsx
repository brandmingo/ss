import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Cursor = () => {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const outline = outlineRef.current;

    // 1. Core Follow Logic
    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      
      // Move dot instantly
      gsap.to(dot, {
        x: clientX,
        y: clientY,
        duration: 0.1,
        ease: "power2.out"
      });

      // Move outline with a smooth lag (lerp)
      gsap.to(outline, {
        x: clientX,
        y: clientY,
        duration: 0.4,
        ease: "power2.out"
      });
    };

    // 2. Interaction Logic
    const onMouseEnter = () => outline.classList.add('cursor-hover');
    const onMouseLeave = () => outline.classList.remove('cursor-hover');

    window.addEventListener('mousemove', onMouseMove);

    // Attach listeners to all interactive elements
    const targets = document.querySelectorAll('a, button, [data-magnetic]');
    targets.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      targets.forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={outlineRef} className="cursor-outline" />
    </>
  );
};

export default Cursor;