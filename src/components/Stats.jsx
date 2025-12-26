import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Stats.css';

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
    const containerRef = useRef(null);
    const stats = [
        { value: "25M+", label: "Total Views Generated" },
        { value: "$1M+", label: "Leads from One Video" },
        { value: "50K+", label: "Followers Grown" },
        { value: "30K+", label: "Sales Attributed" }
    ];

    useEffect(() => {
        const elements = containerRef.current.querySelectorAll('.stat-item');

        gsap.fromTo(elements,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, []);

    return (
        <section className="stats-section" ref={containerRef}>
            <div className="stats-header">
                <h2>PROVEN PERFORMANCE</h2>
                <p>CREDIBILITY & EXPERIENCE</p>
            </div>
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-item">
                        <h3 className="stat-value">{stat.value}</h3>
                        <p className="stat-label">{stat.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Stats;
