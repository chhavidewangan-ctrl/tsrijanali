import React, { useState, useEffect } from "react";

function Contact() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>Contact Us</h2>
      <p style={styles.sub}>
        Get in touch with Tsrijanali IT Service for your project inquiries
        and support.
      </p>

      <div
        style={{
          ...styles.container,
          flexDirection: isMobile ? "column" : "row", // ✅ mobile: 1 column
        }}
      >
        {/* Contact Info */}
        <div style={styles.infoBox}>
          <h3>Our Office</h3>
          <p>📍 New Dhamtari Rd, opp. Mahadev Tata Motors, Devpuri, Raipur, Chhattisgarh 492015</p>
          <p>✉ tsrijanalifoodnservices@gmail.com</p>
          <p>☎ +91 96449 74441 | +91 96449 74442</p>
        </div>

        {/* Contact Form */}
        <form style={styles.form}>
          <input type="text" placeholder="Your Name" style={styles.input} />
          <input type="email" placeholder="Your Email" style={styles.input} />
          <input type="text" placeholder="Subject" style={styles.input} />
          <textarea placeholder="Message" rows={5} style={styles.textarea}></textarea>
          <button type="submit" style={styles.btn}>Send Message</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: "80px 20px",
    backgroundColor: "#fff7ed",
  },
  heading: {
    textAlign: "center",
    fontSize: "36px",
    marginBottom: "10px",
    color: "#111827",
  },
  sub: {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: "50px",
    fontSize: "16px",
  },
  container: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  infoBox: {
    flex: "1",
    backgroundColor: "#ffffff",
    padding: "35px",
    borderRadius: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
    fontSize: "16px",
    lineHeight: "1.7",
  },
  form: {
    flex: "1",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    backgroundColor: "#ffffff",
    padding: "35px",
    borderRadius: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
  },
  input: {
    padding: "12px 15px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "16px",
  },
  textarea: {
    padding: "12px 15px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "16px",
  },
  btn: {
    padding: "12px 20px",
    backgroundColor: "#38bdf8",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default Contact;
