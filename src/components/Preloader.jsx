import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
    const containerRef = useRef(null);
    const counterRef = useRef(null);
    const [count, setCount] = useState(0);

    useEffect(() => {
        let currentCount = 0;

        // Simulate loading progress
        const interval = setInterval(() => {
            currentCount += Math.floor(Math.random() * 10) + 1;
            if (currentCount > 100) {
                currentCount = 100;
                clearInterval(interval);

                // Reveal animation
                gsap.to(containerRef.current, {
                    yPercent: -100,
                    duration: 1,
                    ease: "power4.inOut",
                    delay: 0.5,
                    onComplete: onComplete
                });
            }
            setCount(currentCount);
        }, 50);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className="preloader" ref={containerRef}>
            <div className="counter" ref={counterRef}>
                {count}%
            </div>
            <div className="preloader-text">
                TODAY IS THE DAY
            </div>
        </div>
    );
};

export default Preloader;
