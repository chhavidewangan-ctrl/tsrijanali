import React, { useEffect, useRef, useState } from "react";

function About() {
  const [activeCard, setActiveCard] = useState(null);
  const [showLeft, setShowLeft] = useState([]);
  const [showRight, setShowRight] = useState([]);
  const hasRun = useRef(false);

  const [screen, setScreen] = useState(window.innerWidth);

  const isMobile = screen <= 768;
  const isTablet = screen > 768 && screen <= 1024;

  useEffect(() => {
    const resize = () => setScreen(window.innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const leftPoints = [
    "1 Year of Industry Experience",
    "24/7 Customer Support",
    "Cutting-Edge Technologies",
    "On-Time Delivery"
  ];

  const rightPoints = [
    "50+ Successful Projects",
    "Expert Team",
    "Affordable Pricing",
    "Post-Launch Support"
  ];

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    leftPoints.forEach((_, index) => {
      setTimeout(() => {
        setShowLeft(prev => [...prev, leftPoints[index]]);
        setShowRight(prev => [...prev, rightPoints[index]]);
      }, index * 500);
    });
  }, []);

  return (
    <div style={{ ...styles.container, padding: isMobile ? "30px" : "50px" }}>
      <h1 style={styles.heading}>About Tsrijanali IT Service</h1>

      <p style={styles.text}>
        Tsrijanali IT Service is a professional IT solutions company providing
        web development, software solutions, digital marketing, and technical
        support.
      </p>

      <p style={styles.text}>
        Our mission is to deliver reliable, scalable, and cost-effective IT
        services that help our clients grow.
      </p>

      {/* CORE VALUES */}
      <h2 style={styles.coreHeading}>Our Core Values</h2>

      <div
        style={{
          ...styles.coreContainer,
          flexDirection: isMobile ? "column" : "row",
          flexWrap: isTablet ? "wrap" : "nowrap",
          justifyContent: "center"
        }}
      >
        {["🏅 Excellence", "🤝 Collaboration", "📈 Innovation", "🛡️ Integrity"].map(
          (item, index) => (
            <div
              key={index}
              style={{
                ...styles.card,
                width: isMobile ? "100%" : "220px",
                ...(activeCard === index ? styles.activeCard : {})
              }}
              onClick={() => setActiveCard(index)}
              onMouseEnter={() => !isMobile && setActiveCard(index)}
              onMouseLeave={() => !isMobile && setActiveCard(null)}
            >
              <div style={styles.icon}>{item.split(" ")[0]}</div>
              <h3 style={styles.cardTitle}>{item.split(" ")[1]}</h3>
              <p style={styles.cardText}>
                {index === 0 && "Committed to delivering the highest quality"}
                {index === 1 && "Working together towards success"}
                {index === 2 && "Embracing new technologies and ideas"}
                {index === 3 && "Honest and transparent in all we do"}
              </p>
            </div>
          )
        )}
      </div>

      {/* WHY CHOOSE US */}
      <div style={{ ...styles.whyWrapper, padding: isMobile ? "30px" : "50px" }}>
        <h2 style={styles.whyHeading}>Why Choose Tsrijanali IT Services?</h2>

        <div
          style={{
            ...styles.whyContent,
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? "30px" : "80px"
          }}
        >
          <div style={styles.column}>
            {showLeft.map((item, index) => (
              <div key={index} style={{ ...styles.item, opacity: 1 }}>
                <span style={styles.dot}></span>
                {item}
              </div>
            ))}
          </div>

          <div style={styles.column}>
            {showRight.map((item, index) => (
              <div key={index} style={{ ...styles.item, opacity: 1 }}>
                <span style={styles.dot}></span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */
const styles = {
  container: { maxWidth: "1100px", margin: "auto" },

  heading: { textAlign: "center", marginBottom: "20px", fontSize: "32px" },

  text: {
    fontSize: "16px",
    lineHeight: "1.7",
    marginBottom: "15px",
    textAlign: "center"
  },

  coreHeading: {
    textAlign: "center",
    marginTop: "70px",
    marginBottom: "40px",
    fontSize: "28px"
  },

  coreContainer: {
    display: "flex",
    gap: "25px",
    marginBottom: "80px"
  },

  card: {
    backgroundColor: "#f5ccf2",
    padding: "30px 20px",
    borderRadius: "16px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)"
  },

  activeCard: {
    transform: "translateY(-15px) scale(1.05)",
    boxShadow: "0 30px 60px rgba(0,0,0,0.25)"
  },

  icon: {
    width: "60px",
    height: "60px",
    margin: "0 auto 20px",
    backgroundColor: "#fff1e6",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "26px"
  },

  cardTitle: { fontSize: "18px", fontWeight: "600", marginBottom: "10px" },

  cardText: { fontSize: "15px", color: "#374151" },

  whyWrapper: {
    backgroundColor: "#fff6e9",
    borderRadius: "30px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.12)"
  },

  whyHeading: {
    textAlign: "center",
    fontSize: "26px",
    marginBottom: "40px"
  },

  whyContent: {
    display: "flex",
    justifyContent: "space-between"
  },

  column: { display: "flex", flexDirection: "column", gap: "22px" },

  item: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    fontSize: "18px"
  },

  dot: {
    width: "10px",
    height: "10px",
    backgroundColor: "#f97316",
    borderRadius: "50%"
  }
};

export default About;
