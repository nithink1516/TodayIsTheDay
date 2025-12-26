import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const services = [
    "High-end Brand Commercials",
    "Viral Short-form Content",
    "Social Media Management",
    "Founder-led Personal Branding",
    "Product Launches & GTM",
    "Event Highlight Films",
    "Brand Storytelling",
    "UGC & Performance Creative"
];

const Services = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const items = containerRef.current.querySelectorAll('.service-item');

        gsap.fromTo(items,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, []);

    return (
        <section className="services-section" id="services" ref={containerRef}>
            <div className="services-header">
                <h2>CORE CAPABILITIES</h2>
                <div className="line"></div>
            </div>
            <div className="services-list">
                {services.map((service, index) => (
                    <div key={index} className="service-item">
                        <span className="service-number">{(index + 1).toString().padStart(2, '0')}</span>
                        <h3 className="service-name">{service}</h3>
                        <div className="service-arrow">→</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
