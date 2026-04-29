import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero = () => {
    const MotionDiv = motion.div;
    const highlights = [
        "Scenic rail journeys",
        "Coastal resorts",
        "Culture and heritage"
    ];

    return (
        <section className="hero hero-template">
            <div className="hero-backdrop" />
            <div className="container hero-shell hero-balanced">
                <MotionDiv
                    className="hero-copy"
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65 }}
                >
                    <span className="section-kicker hero-kicker">Explore Sri Lanka</span>
                    <h1>Luxury coastal stays, cultural journeys, and curated island escapes.</h1>
                    <p>
                        Discover Sigiriya, Ella, Mirissa, Kandy, and Galle through thoughtfully curated journeys,
                        scenic stays, and memorable island escapes.
                    </p>
                    <div className="hero-actions">
                        <Link to="/locations" className="btn">Explore Destinations</Link>
                        <Link to="/tours" className="btn btn-outline">Find Top Tours</Link>
                    </div>
                </MotionDiv>

                <MotionDiv
                    className="hero-aside"
                    initial={{ opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.65, delay: 0.1 }}
                >
                    <div className="hero-info-card">
                        <span className="section-kicker">Signature Escapes</span>
                        <h3>Journeys shaped for comfort, scenery, and clarity.</h3>
                        <div className="hero-info-grid">
                            {highlights.map((item) => (
                                <div key={item} className="hero-info-pill">{item}</div>
                            ))}
                        </div>
                    </div>
                </MotionDiv>
            </div>
        </section>
    );
};

export default Hero;
