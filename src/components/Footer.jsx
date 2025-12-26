import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="footer-content">
                <div className="footer-cta">
                    <h2>READY TO START?</h2>
                    <a href="mailto:hello@todayistheday.agency" className="email-link">hello@todayistheday.agency</a>
                </div>
                <div className="footer-links">
                    <div className="link-group">
                        <h3>Socials</h3>
                        <a href="#">Instagram</a>
                        <a href="#">Twitter/X</a>
                        <a href="#">LinkedIn</a>
                    </div>
                    <div className="link-group">
                        <h3>Office</h3>
                        <p>Toronto, ON</p>
                        <p>Canada</p>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Today is the Day. All rights reserved.</p>
                <p>Designed by Antigravity</p>
            </div>
        </footer>
    );
};

export default Footer;
