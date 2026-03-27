import React, { useEffect, useRef } from "react";

const teamMembers = [
  {
    name: "Hemkumar",
    role: "Senior Software Developer",
    desc: "Full-stack developer specializing in scalable web and mobile solutions. Experienced in leading projects and delivering high-quality products.",
    img: "https://via.placeholder.com/130"
  },
  {
    name: "Jeet Devangan",
    role: "Senior Software Developer",
    desc: "Expert in modern frameworks, cloud deployment, and database-driven systems with a strong focus on innovation and performance.",
    img: "https://via.placeholder.com/130"
  },
  {
    name: "team member",
    role: "UI/UX Designer",
    desc: "Creating beautiful and functional designs for web and mobile applications.",
    img: "https://via.placeholder.com/130"
  },
  {
    name: "team member",
    role: "Digital Marketer",
    desc: "Boosting brand visibility and engagement through data-driven marketing strategies.",
    img: "https://via.placeholder.com/130"
  }
];

function Team() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    let scrollAmount = container.scrollWidth; // start from right

    const scroll = () => {
      scrollAmount -= 0.5; // speed
      if (scrollAmount <= 0) scrollAmount = container.scrollWidth / 2;
      container.scrollLeft = scrollAmount;
      requestAnimationFrame(scroll);
    };

    scroll();
  }, []);

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>Our Team</h2>
      <p style={styles.sub}>
        Meet the people who turn ideas into powerful digital solutions.
      </p>

      <div style={styles.scrollContainer} ref={scrollRef}>
        <div style={styles.track}>
          {[...teamMembers, ...teamMembers].map((member, index) => (
            <div key={index} style={styles.card}>
              <img src={member.img} alt={member.name} style={styles.image} />
              <h3 style={styles.name}>{member.name}</h3>
              <p style={styles.role}>{member.role}</p>
              <p style={styles.desc}>{member.desc}</p>

              <div style={styles.socials}>
                <a href="#" style={styles.icon}>📸</a>
                <a href="#" style={styles.icon}>💼</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: "80px 30px",
    background: "linear-gradient(135deg, #fff7ed, #ffe4cc)"
  },
  heading: {
    fontSize: "36px",
    textAlign: "center",
    marginBottom: "10px",
    color: "#111827"
  },
  sub: {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: "50px",
    fontSize: "16px"
  },
  scrollContainer: {
    overflow: "hidden",
    width: "100%"
  },
  track: {
    display: "flex",
    gap: "30px",
    width: "max-content"
  },
  card: {
    minWidth: "260px",
    backgroundColor: "#ffffff",
    borderRadius: "18px",
    padding: "25px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
    textAlign: "center"
  },
  image: {
    width: "130px",
    height: "130px",
    borderRadius: "16px",
    objectFit: "cover",
    marginBottom: "15px"
  },
  name: {
    fontSize: "22px",
    marginBottom: "6px",
    color: "#111827"
  },
  role: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#f97316",
    marginBottom: "14px",
    textTransform: "uppercase"
  },
  desc: {
    fontSize: "15px",
    color: "#4b5563",
    lineHeight: "1.7",
    marginBottom: "18px",
    maxWidth: "220px",
    margin: "0 auto 18px auto"
  },
  socials: {
    display: "flex",
    gap: "14px",
    justifyContent: "center"
  },
  icon: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    backgroundColor: "#fff7ed",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    textDecoration: "none",
    boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
    cursor: "pointer"
  }
};

export default Team;
