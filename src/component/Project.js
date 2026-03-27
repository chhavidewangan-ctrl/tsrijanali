function Projects() {
  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>Our Projects</h2>
      <p style={styles.subHeading}>
        A glimpse of solutions we have delivered across industries.
      </p>

      <div style={styles.projectRow}>
        {/* Project 1 */}
        <div style={styles.projectBox}>
          <div style={styles.content}>
            <span style={styles.tag}>Architecture</span>
            <h3 style={styles.title}>VAAS Portfolio</h3>
            <p style={styles.desc}>
              A modern portfolio website highlighting architectural designs,
              interiors, and 3D visualizations.
            </p>

            <div style={styles.techRow}>
              <span style={styles.tech}>React</span>
              <span style={styles.tech}>Figma</span>
              <span style={styles.tech}>Node.js</span>
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div style={styles.projectBox}>
          <div style={styles.content}>
            <span style={styles.tag}>Education</span>
            <h3 style={styles.title}>
              Shri Sitaram Art & Science College
            </h3>
            <p style={styles.desc}>
              Academic website showcasing courses, faculty, campus life,
              admissions, and events.
            </p>

            <div style={styles.techRow}>
              <span style={styles.tech}>React</span>
              <span style={styles.tech}>Next.js</span>
            </div>
          </div>
        </div>

        {/* Project 3 */}
        <div style={styles.projectBox}>
          <div style={styles.content}>
            <span style={styles.tag}>Web Development</span>
            <h3 style={styles.title}>Sattvik Kaleva</h3>
            <p style={styles.desc}>
              Food ordering platform with clean UI, fast performance,
              and real-time order tracking.
            </p>

            <div style={styles.techRow}>
              <span style={styles.tech}>React</span>
              <span style={styles.tech}>Node.js</span>
              <span style={styles.tech}>MongoDB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    backgroundColor: "#fff9f6",
    padding: "90px 30px",
    color: "#111827"
  },

  heading: {
    textAlign: "center",
    fontSize: "34px",
    marginBottom: "10px",
    fontWeight: "700"
  },

  subHeading: {
    textAlign: "center",
    color: "#e36c0a",
    marginBottom: "60px",
    fontSize: "16px"
  },

  projectRow: {
    display: "flex",
    gap: "30px",
    overflowX: "auto",
    paddingBottom: "10px"
  },

  projectBox: {
    minWidth: "360px",
    backgroundColor: "#f1b998",
    borderRadius: "22px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.12)"
  },

  content: {
    padding: "28px"
  },

  tag: {
    color: "#e36c0a",
    fontSize: "13px",
    fontWeight: "600",
    textTransform: "uppercase"
  },

  title: {
    fontSize: "21px",
    margin: "12px 0",
    color: "#111827"
  },

  desc: {
    fontSize: "15px",
    color: "#374151",
    lineHeight: "1.7",
    marginBottom: "20px"
  },

  techRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap"
  },

  tech: {
    backgroundColor: "#ffffff",
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "12px",
    color: "#e36c0a",
    fontWeight: "500",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }
};

export default Projects;
