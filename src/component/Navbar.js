import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../logo.jpeg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [screen, setScreen] = useState(window.innerWidth);

  useEffect(() => {
    const resize = () => {
      setScreen(window.innerWidth);
      if (window.innerWidth > 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const isMobileOrTablet = screen <= 1024;

  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: screen <= 768 ? "12px 20px" : "14px 40px",
      backgroundColor: "#d97025",
      position: "relative",
      zIndex: 1000
    },

    logoSection: {
      display: "flex",
      alignItems: "center",
      gap: "10px"
    },

    logoImg: {
      width: screen <= 768 ? "42px" : "50px",
      height: screen <= 768 ? "42px" : "50px"
    },

    title: {
      fontSize: screen <= 768 ? "16px" : "18px",
      fontWeight: "600",
      color: "#fff"
    },

    hamburger: {
      fontSize: "30px",
      cursor: "pointer",
      color: "#fff",
      display: isMobileOrTablet ? "block" : "none"
    },

    navLinks: {
      display: isMobileOrTablet ? (menuOpen ? "flex" : "none") : "flex",
      flexDirection: isMobileOrTablet ? "column" : "row",
      listStyle: "none",
      gap: isMobileOrTablet ? "20px" : "35px",
      position: isMobileOrTablet ? "absolute" : "static",
      top: "70px",
      right: 0,
      width: isMobileOrTablet ? "100%" : "auto",
      backgroundColor: "#d97025",
      padding: isMobileOrTablet ? "25px 0" : "0",
      alignItems: "center"
    },

    link: {
      color: "#fff",
      textDecoration: "none",
      fontSize: "16px",
      fontWeight: "500"
    }
  };

  return (
    <nav style={styles.navbar}>
      {/* Logo */}
      <div style={styles.logoSection}>
        <img src={logo} alt="logo" style={styles.logoImg} />
        <span style={styles.title}>Tsrijanali IT Service</span>
      </div>

      {/* Hamburger */}
      <div
        style={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* Menu */}
      <ul style={styles.navLinks}>
        {[
          ["Home", "/"],
          ["About", "/about"],
          ["Services", "/services"],
          ["Project", "/project"],
          ["Gallery", "/gallery"],
          ["Team", "/team"],
          ["Contact", "/contact"]
        ].map(([label, path], i) => (
          <li key={i}>
            <Link
              to={path}
              style={styles.link}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
