import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div>
                    <p className="footer-brand">TravelGo</p>
                    <p className="footer-copy">
                        Premium travel planning for beach escapes, cultural journeys, and curated Sri Lankan adventures.
                    </p>
                </div>
                <div>
                    <p className="footer-title">Explore</p>
                    <div className="footer-links">
                        <Link to="/locations">Destinations</Link>
                        <Link to="/tours">Tours</Link>
                        <Link to="/about">About</Link>
                        <Link to="/faq">FAQ</Link>
                        <Link to="/contact">Contact</Link>
                    </div>
                </div>
                <div>
                    <p className="footer-title">Support</p>
                    <div className="footer-links">
                        <Link to="/faq">FAQ</Link>
                        <Link to="/contact">Contact</Link>
                        <Link to="/my-bookings">Bookings</Link>
                    </div>
                </div>
            </div>
            <div className="container footer-bottom">
                <p>Copyright 2026 TravelGo. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
