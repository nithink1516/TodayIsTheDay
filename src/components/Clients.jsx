import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Clients.css';

const clientsList = [
    "Honda", "Lexus", "George Brown College", "Ryse Smart Shades",
    "AnonCoin", "Caseco", "School of Design", "Stan Store",
    "Aviron", "Cafe Landwer", "Buldak", "Doli Deor",
    "Atif Aslam", "Zakir Khan", "Universal Music",
    "Layr Media", "Omega Orion", "Brita", "Xbox", "Halal Ribfest"
];

const Clients = () => {
    const marqueeRef = useRef(null);

    useEffect(() => {
        // Basic infinite scroll animation
        const marquee = marqueeRef.current;

        // Clone children for seamless loop
        const content = marquee.innerHTML;
        marquee.innerHTML = content + content;

        const width = marquee.scrollWidth / 2;

        gsap.to(marquee, {
            x: -width,
            duration: 43,
            ease: "none",
            repeat: -1
        });

    }, []);

    return (
        <section className="clients-section">
            <div className="clients-header">
                <p>TRUSTED BY INNOVATORS & INDUSTRY LEADERS</p>
            </div>
            <div className="marquee-container">
                <div className="marquee-content" ref={marqueeRef}>
                    {clientsList.map((client, i) => (
                        <span key={i} className="client-name">{client}</span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Clients;
