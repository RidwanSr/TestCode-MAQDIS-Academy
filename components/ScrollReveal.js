'use client';

import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const lastScrollY = useRef(0);
  const [direction, setDirection] = useState('down');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const currentScrollY = window.scrollY;
        setDirection(currentScrollY >= lastScrollY.current ? 'down' : 'up');
        lastScrollY.current = currentScrollY;
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -80px 0px',
      }
    );

    const currentElement = ref.current;

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={[
        'scroll-reveal',
        direction === 'up' ? 'scroll-reveal-up' : 'scroll-reveal-down',
        isVisible ? 'is-visible' : '',
        className,
      ].join(' ')}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
