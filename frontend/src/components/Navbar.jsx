import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Navbar = () => {
    const { userInfo, logout } = useAuth();
    const { pathname } = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const isHome = pathname === "/";

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = () => {
        logout();
        closeMenu();
    };

    return (
        <nav className={`navbar ${isHome ? "navbar-home" : ""}`}>
            <div className="container nav-content">
                <Link to="/" className="logo" onClick={closeMenu}>TravelGo</Link>

                <button
                    type="button"
                    className="menu-toggle"
                    aria-expanded={menuOpen}
                    aria-label="Toggle navigation menu"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
                    <Link to="/" onClick={closeMenu}>Home</Link>
                    <Link to="/locations" onClick={closeMenu}>Destinations</Link>
                    <Link to="/tours" onClick={closeMenu}>Tours</Link>
                    <Link to="/about" onClick={closeMenu}>About</Link>
                    <Link to="/faq" onClick={closeMenu}>FAQ</Link>
                    <Link to="/contact" onClick={closeMenu}>Contact</Link>

                    {userInfo ? (
                        <>
                            <Link to="/my-bookings" onClick={closeMenu}>Dashboard</Link>
                            <Link to="/profile" onClick={closeMenu}>Profile</Link>
                            {userInfo.role === "admin" && <Link to="/admin" onClick={closeMenu}>Admin</Link>}
                            <button type="button" className="btn small nav-action" onClick={handleLogout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={closeMenu}>Login</Link>
                            <Link to="/register" className="btn small nav-action" onClick={closeMenu}>Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
