import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Cursor.css';

const Cursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        // Move cursor logic
        const moveCursor = (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1
            });
            gsap.to(follower, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3
            });
        };

        // Hover effects logic
        const handleHover = () => {
            cursor.classList.add('active');
            follower.classList.add('active');
        };

        const handleLeave = () => {
            cursor.classList.remove('active');
            follower.classList.remove('active');
        };

        window.addEventListener('mousemove', moveCursor);

        // Add event listeners to all interactive elements
        const links = document.querySelectorAll('a, button, .service-item, .case-card');
        links.forEach(link => {
            link.addEventListener('mouseenter', handleHover);
            link.addEventListener('mouseleave', handleLeave);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            links.forEach(link => {
                link.removeEventListener('mouseenter', handleHover);
                link.removeEventListener('mouseleave', handleLeave);
            });
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className="cursor"></div>
            <div ref={followerRef} className="cursor-follower"></div>
        </>
    );
};

export default Cursor;
