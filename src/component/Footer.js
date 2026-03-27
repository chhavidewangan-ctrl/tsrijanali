import React, { useEffect, useState } from "react";

function Footer() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const resize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const isMobile = width <= 768;
  const isTablet = width > 768 && width <= 1024;

  return (
    <div style={styles.footer}>
      <div
        style={{
          ...styles.container,
          flexDirection: isMobile ? "column" : "row",
          textAlign: isMobile ? "center" : "left"
        }}
      >
        {/* Company Info */}
        <div style={styles.col}>
          <h3 style={styles.logo}>TSRIJANALI</h3>
          <span style={styles.subLogo}>IT Services</span>

          <p style={styles.desc}>
            Transforming businesses through innovative technology solutions
            and exceptional service.
          </p>

          <div
            style={{
              ...styles.socialRow,
              justifyContent: isMobile ? "center" : "flex-start"
            }}
          >
            <div style={styles.social}>f</div>
            <div style={styles.social}>in</div>
            <div style={styles.social}>ig</div>
            <div style={styles.social}>yt</div>
          </div>
        </div>

        {/* Quick Links */}
        <div style={styles.col}>
          <h4 style={styles.heading}>Quick Links</h4>
          <ul style={styles.list}>
            <li>Home</li>
            <li>Services</li>
            <li>Projects</li>
            <li>Gallery</li>
            <li>Team</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Services */}
        <div style={styles.col}>
          <h4 style={styles.heading}>Our Services</h4>
          <ul style={styles.list}>
            <li>Website Development</li>
            <li>Mobile App Development</li>
            <li>Hosting & Deployment</li>
            <li>Software Solutions</li>
            <li>Hardware IoT Services</li>
          </ul>
        </div>

        {/* Contact */}
        <div style={styles.col}>
          <h4 style={styles.heading}>Contact Us</h4>

          <p style={styles.contactItem}>
            📍 New Dhamtari Rd, opp. Mahadev Tata Motors,
            Devpuri, Raipur, Chhattisgarh 492015
          </p>

          <p style={styles.contactItem}>
            ✉ tsrijanalifoodnservices@gmail.com
          </p>

          <p style={styles.contactItem}>
            ☎ +91 96449 74441 <br />
            +91 96449 74442
          </p>
        </div>
      </div>

      <div style={styles.bottom}>
        © {new Date().getFullYear()} Tsrijanali IT Services. All rights reserved.
      </div>
    </div>
  );
}

const styles = {
  footer: {
    background: "linear-gradient(120deg, #fffaf5, #ffe8c7)",
    paddingTop: "80px",
    color: "#374151"
  },

  container: {
    maxWidth: "1200px",
    margin: "auto",
    display: "flex",
    gap: "40px",
    padding: "0 30px 60px",
    flexWrap: "wrap"
  },

  col: {
    flex: "1 1 220px",
    minWidth: "220px"
  },

  logo: {
    fontSize: "26px",
    fontWeight: "800",
    marginBottom: "4px",
    color: "#111827"
  },

  subLogo: {
    fontSize: "14px",
    color: "#f97316",
    fontWeight: "600"
  },

  desc: {
    marginTop: "20px",
    fontSize: "15px",
    lineHeight: "1.7"
  },

  socialRow: {
    display: "flex",
    gap: "12px",
    marginTop: "25px"
  },

  social: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 5px 15px rgba(0,0,0,0.15)"
  },

  heading: {
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#111827"
  },

  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    fontSize: "15px",
    cursor: "pointer"
  },

  contactItem: {
    fontSize: "15px",
    lineHeight: "1.6",
    marginBottom: "15px"
  },

  bottom: {
    borderTop: "1px solid #f3caa3",
    textAlign: "center",
    padding: "18px",
    fontSize: "14px",
    backgroundColor: "#fff3e0"
  }
};

export default Footer;
