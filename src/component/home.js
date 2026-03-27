import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import logo2 from "../logo2.jpeg";
import hero1 from "../hero1.jpeg";
import hero2 from "../hero2.jpeg";
import hero3 from "../hero3.jpeg";

const Home = () => {
  const navigate = useNavigate();

  const images = [logo2, hero1, hero2, hero3];
  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(true);
  const [screen, setScreen] = useState(window.innerWidth);

  useEffect(() => {
    const resize = () => setScreen(window.innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentImage((prev) =>
          prev === images.length - 1 ? 0 : prev + 1
        );
        setFade(true);
      }, 400);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const isMobile = screen <= 768;
  const isTablet = screen > 768 && screen <= 1024;

  const styles = {
    container: {
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: isMobile
        ? "50px 20px"
        : isTablet
        ? "70px 30px"
        : "90px 60px",
      backgroundColor: "#eceef4",
      gap: isMobile ? "40px" : "0"
    },

    left: {
      width: isMobile ? "100%" : "50%",
      textAlign: isMobile ? "center" : "left"
    },

    heading: {
      fontSize: isMobile ? "28px" : isTablet ? "38px" : "48px",
      fontWeight: "700",
      marginBottom: "20px",
      lineHeight: "1.2"
    },

    highlight: { color: "#d66712" },

    text: {
      fontSize: isMobile ? "15px" : "18px",
      marginBottom: "30px",
      color: "#374151"
    },

    btnGroup: {
      display: "flex",
      justifyContent: isMobile ? "center" : "flex-start",
      flexWrap: "wrap",
      gap: "15px"
    },

    primaryBtn: {
      backgroundColor: "#38bdf8",
      padding: "12px 24px",
      borderRadius: "8px",
      border: "none",
      fontWeight: "600",
      cursor: "pointer"
    },

    secondaryBtn: {
      backgroundColor: "transparent",
      border: "1px solid #38bdf8",
      color: "#38bdf8",
      padding: "12px 24px",
      borderRadius: "8px",
      fontWeight: "600",
      cursor: "pointer"
    },

    right: {
      width: isMobile ? "100%" : "45%",
      textAlign: "center"
    },

    image: {
      width: "100%",
      maxWidth: isMobile ? "320px" : "450px",
      height: isMobile ? "240px" : "350px",
      objectFit: "cover",
      borderRadius: "16px",
      transition: "opacity 0.4s ease-in-out",
      boxShadow: "0 20px 40px rgba(0,0,0,0.25)"
    }
  };

  return (
    <section style={styles.container}>
      <div style={styles.left}>
        <h1 style={styles.heading}>
          Grow Your Business With
          <span style={styles.highlight}> Tsrijanali IT Service</span>
        </h1>

        <p style={styles.text}>
          We provide professional web development, app development,
          and digital marketing solutions.
        </p>

        <div style={styles.btnGroup}>
          <button
            style={styles.primaryBtn}
            onClick={() => navigate("/services")}
          >
            Get Started
          </button>

          <button
            style={styles.secondaryBtn}
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </button>
        </div>
      </div>

      <div style={styles.right}>
        <img
          src={images[currentImage]}
          alt="Hero"
          style={{
            ...styles.image,
            opacity: fade ? 1 : 0
          }}
        />
      </div>
    </section>
  );
};

export default Home;
