import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Header.css';

const Header = () => {
    const headerRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(headerRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out' }
        );
    }, []);

    return (
        <header ref={headerRef} className="header">
            <div className="logo">TODAY IS THE DAY</div>
            <nav className="nav">
                <a href="#work">Work</a>
                <a href="#services">Services</a>
                <a href="#about">About</a>
                <a href="#contact" className="cta-button">Let's Talk</a>
            </nav>
        </header>
    );
};

export default Header;
