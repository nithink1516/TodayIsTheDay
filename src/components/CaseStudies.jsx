import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CaseStudies.css';

gsap.registerPlugin(ScrollTrigger);

const cases = [
    {
        id: 1,
        client: "Nexus Tech",
        category: "SaaS Dashboard",
        description: "Redefining data visualization for enterprise users.",
        image: "/modern_tech_startup_screenshot_1766742970691.png" // Using the generated image
    },
    {
        id: 2,
        client: "Aura Botanicals",
        category: "Lifestyle Brand",
        description: "Organic growth strategy reaching 500k+ accounts.",
        image: "https://placehold.co/600x400/1a1a1a/ffffff?text=Aura+Botanicals"
    },
    {
        id: 3,
        client: "Echo Social",
        category: "App Launch",
        description: "Viral go-to-market campaign with 2M+ views.",
        image: "https://placehold.co/600x400/1a1a1a/ffffff?text=Echo+Social"
    }
];

const CaseStudies = () => {
    const sectionRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        const container = containerRef.current;

        // Horizontal Scroll
        const totalWidth = container.scrollWidth;
        const windowWidth = window.innerWidth;
        const scrollLength = totalWidth - windowWidth;

        gsap.to(container, {
            x: -scrollLength,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top top",
                end: `+=${totalWidth}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section className="case-studies-section" ref={sectionRef}>
            <div className="case-studies-header">
                <h2>SELECTED WORK</h2>
            </div>
            <div className="case-studies-container" ref={containerRef}>
                <div className="case-intro">
                    <p>We build<br />brands that<br />matter.</p>
                </div>
                {cases.map((item) => (
                    <div key={item.id} className="case-card">
                        <div className="case-image">
                            <img src={item.image} alt={item.client} />
                        </div>
                        <div className="case-info">
                            <span>{item.category}</span>
                            <h3>{item.client}</h3>
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CaseStudies;
