function Services() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Our Services</h1>

      <div style={styles.cards}>
        {/* Website */}
        <div style={styles.card}>
          <div style={styles.cardTop}>
            <div style={styles.icon}>🌐</div>
            <span style={styles.badge}>1</span>
          </div>
          <div style={styles.body}>
            <h3>Website Development</h3>
            <p style={styles.desc}>
              Responsive and SEO-friendly websites to build a strong digital presence.
            </p>
            <ul style={styles.list}>
              <li>✔ Custom websites</li>
              <li>✔ CMS & Admin Panels</li>
              <li>✔ E-commerce Integration</li>
            </ul>
          </div>
        </div>

        {/* Mobile App */}
        <div style={styles.card}>
          <div style={styles.cardTop}>
            <div style={styles.icon}>📱</div>
            <span style={styles.badge}>2</span>
          </div>
          <div style={styles.body}>
            <h3>Mobile App Development</h3>
            <p style={styles.desc}>
              Powerful Android & iOS apps with smooth user experience.
            </p>
            <ul style={styles.list}>
              <li>✔ Android & iOS Apps</li>
              <li>✔ UI / UX Design</li>
              <li>✔ Testing & Deployment</li>
            </ul>
          </div>
        </div>

        {/* Hosting */}
        <div style={styles.card}>
          <div style={styles.cardTop}>
            <div style={styles.icon}>☁️</div>
            <span style={styles.badge}>3</span>
          </div>
          <div style={styles.body}>
            <h3>Hosting & Deployment</h3>
            <p style={styles.desc}>
              Secure hosting solutions to keep your systems running 24/7.
            </p>
            <ul style={styles.list}>
              <li>✔ Cloud Hosting</li>
              <li>✔ CI/CD Automation</li>
              <li>✔ Domain & SSL</li>
            </ul>
          </div>
        </div>

        {/* Software */}
        <div style={styles.card}>
          <div style={styles.cardTop}>
            <div style={styles.icon}>💻</div>
            <span style={styles.badge}>4</span>
          </div>
          <div style={styles.body}>
            <h3>Software Solutions</h3>
            <p style={styles.desc}>
              Custom software built to improve efficiency and automation.
            </p>
            <ul style={styles.list}>
              <li>✔ ERP & CRM</li>
              <li>✔ Business Automation</li>
              <li>✔ API Integration</li>
            </ul>
          </div>
        </div>

        {/* Digital Marketing */}
        <div style={styles.card}>
          <div style={styles.cardTop}>
            <div style={styles.icon}>📈</div>
            <span style={styles.badge}>5</span>
          </div>
          <div style={styles.body}>
            <h3>Digital Marketing</h3>
            <p style={styles.desc}>
              Grow your brand online with result-oriented strategies.
            </p>
            <ul style={styles.list}>
              <li>✔ SEO</li>
              <li>✔ Social Media Marketing</li>
              <li>✔ Lead Generation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "60px",
    maxWidth: "1300px",
    margin: "auto"
  },
  heading: {
    textAlign: "center",
    marginBottom: "50px",
    color: "#1f2937"
  },
  cards: {
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
    justifyContent: "center"
  },
  card: {
    width: "340px",
    background: "#fff",
    borderRadius: "18px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    overflow: "hidden"
  },
  cardTop: {
    background: "#ff8a00",
    height: "130px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative"
  },
  icon: {
    fontSize: "36px",
    background: "rgba(255,255,255,0.25)",
    padding: "18px",
    borderRadius: "14px",
    color: "#fff"
  },
  badge: {
    position: "absolute",
    top: "15px",
    right: "15px",
    background: "rgba(255,255,255,0.3)",
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    color: "#fff",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  body: {
    padding: "25px"
  },
  desc: {
    fontSize: "15px",
    color: "#4b5563"
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "15px",
    color: "#374151"
  }
};

export default Services;
