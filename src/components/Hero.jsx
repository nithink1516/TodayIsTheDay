import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Hero.css';

const Hero = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const subTextRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        tl.to(containerRef.current, {
            opacity: 1,
            duration: 0.5
        })
            .fromTo(textRef.current.children,
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power4.out' }
            )
            .fromTo(subTextRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
                "-=0.5"
            );

        // Mouse Parallax Effect
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5) * 40; // Movement range
            const yPos = (clientY / window.innerHeight - 0.5) * 40;

            gsap.to(textRef.current, {
                x: xPos,
                y: yPos,
                duration: 1,
                ease: "power2.out"
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };

    }, []);

    return (
        <section className="hero" ref={containerRef}>
            <div className="hero-content">
                <h1 className="hero-title" ref={textRef}>
                    <span>TODAY</span><br />
                    <span>IS THE</span><br />
                    <span className="outline">DAY</span>
                </h1>
                <div className="hero-footer" ref={subTextRef}>
                    <p>Creative Studio Agency</p>
                    <p>Turning views into revenue</p>
                </div>
            </div>
            <div className="hero-video-overlay"></div>
        </section>
    );
};

export default Hero;
