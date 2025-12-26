import React from 'react';
import './About.css';

const founders = [
    {
        name: "Alex Morgan",
        role: "Co-Founder & Creative Director",
        bio: "Ex-creative lead at Pentagram. Obsessed with typography and motion. Believes in design that disrupts.",
        image: "https://placehold.co/400x500/222/fff?text=Alex"
    },
    {
        name: "Sarah Chen",
        role: "Co-Founder & Strategy Lead",
        bio: "Former growth marketer for 3 unicorns. Turns beautiful content into scalable revenue engines.",
        image: "https://placehold.co/400x500/222/fff?text=Sarah"
    }
];

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-header">
                <h2>THE MINDS BEHIND</h2>
                <p>MEET THE FOUNDERS</p>
            </div>
            <div className="founders-grid">
                {founders.map((founder, index) => (
                    <div key={index} className="founder-card">
                        <div className="founder-image">
                            <img src={founder.image} alt={founder.name} />
                            <div className="overlay"></div>
                        </div>
                        <div className="founder-info">
                            <h3>{founder.name}</h3>
                            <h4>{founder.role}</h4>
                            <p>{founder.bio}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default About;
