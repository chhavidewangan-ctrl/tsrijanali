import React, { useEffect, useRef } from "react";

const celebrations = [
  { icon: "🎉", title: "Office Celebrations", desc: "Team celebrations and joyful moments at our workplace." },
  { icon: "🎂", title: "Birthday Celebrations", desc: "Celebrating birthdays together to build strong team bonds." },
  { icon: "🏆", title: "Achievements & Wins", desc: "Milestones, success moments, and project achievements." },
  { icon: "👥", title: "Team Collaboration", desc: "Daily teamwork, brainstorming, and creative discussions." },
  { icon: "🎊", title: "Festive Celebrations", desc: "Festival celebrations bringing culture, joy, and unity." },
  { icon: "💼", title: "Office Environment", desc: "A positive, professional, and innovation-driven workspace." },
  { icon: "🤝", title: "Client Meetings", desc: "Productive discussions and meetings with valued clients." },
  { icon: "📚", title: "Training & Workshops", desc: "Skill enhancement sessions, learning, and team workshops." }
];

function Gallery() {
  const scrollRef = useRef(null);

  // 🔥 Auto Scroll Effect
  useEffect(() => {
    const container = scrollRef.current;
    let scrollAmount = 0;

    const scroll = () => {
      scrollAmount += 0.5; // speed
      if (scrollAmount >= container.scrollWidth / 2) scrollAmount = 0;
      container.scrollLeft = scrollAmount;
      requestAnimationFrame(scroll);
    };

    scroll();
  }, []);

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>Gallery</h2>
      <p style={styles.subHeading}>A glimpse of our office culture, celebrations, and professional moments.</p>

      <div style={styles.scrollContainer} ref={scrollRef}>
        <div style={styles.track}>
          {[...celebrations, ...celebrations].map((item, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.iconBox}>{item.icon}</div>
              <h4 style={styles.title}>{item.title}</h4>
              <p style={styles.desc}>{item.desc}</p>
              <span style={styles.note}>Images coming soon</span>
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
    background: "linear-gradient(180deg, #fffaf5, #fde7c7)"
  },

  heading: {
    textAlign: "center",
    fontSize: "34px",
    marginBottom: "10px",
    color: "#1f2937"
  },

  subHeading: {
    textAlign: "center",
    color: "#92400e",
    marginBottom: "50px",
    maxWidth: "700px",
    margin: "0 auto 50px auto"
  },

  scrollContainer: {
    overflow: "hidden",
    width: "100%"
  },

  track: {
    display: "grid",
    gridAutoFlow: "column",
    gridTemplateRows: "repeat(2, 1fr)", // ✅ 2 rows always
    gap: "30px",
    width: "max-content"
  },

  card: {
    width: "260px",
    backgroundColor: "#fff",
    borderRadius: "22px",
    padding: "30px 20px",
    textAlign: "center",
    boxShadow: "0 15px 40px rgba(0,0,0,0.12)"
  },

  iconBox: {
    width: "80px",
    height: "80px",
    margin: "0 auto 20px",
    borderRadius: "50%",
    backgroundColor: "#ffedd5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "34px"
  },

  title: {
    fontSize: "18px",
    marginBottom: "10px",
    color: "#111827"
  },

  desc: {
    fontSize: "14px",
    color: "#6b7280",
    lineHeight: "1.6",
    marginBottom: "15px"
  },

  note: {
    fontSize: "12px",
    color: "#f97316",
    fontWeight: "500"
  }
};

export default Gallery;
