import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div style={styles.overlay}></div>
        <div style={styles.heroContent}>
          <h1>Point Break </h1>
          <p>Enjoy Your Vacation With Us</p>
          <div style={styles.buttons}>
            <Link to="/login">
              <button style={styles.loginButton}>Login</button>
            </Link>
            <Link to="/register">
              <button style={styles.registerButton}>Register</button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={styles.aboutSection}>
        <h2>About Us</h2>
        <p>
          Welcome to Point Break, your ultimate destination for all things adventure and adrenaline! Whether you're a seasoned thrill-seeker or a newcomer eager to dive into the world of extreme sports, our platform is designed to inspire, inform, and equip you for your next adventure.
        </p>
      </section>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <h2>Why Choose Point Break?</h2>
        <div style={styles.featureCards}>
          <div style={styles.card}>
            <h3>Track Progress</h3>
            <p>Monitor your workouts and see your improvement over time.</p>
          </div>
          <div style={styles.card}>
            <h3>Personal Dashboard</h3>
            <p>Access your protected profile with personalized data.</p>
          </div>
          <div style={styles.card}>
            <h3>Stay Motivated</h3>
            <p>Set goals, check stats, and stay motivated every day!</p>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section style={styles.footerSection}>
        <p>© 2026 Point Break. All rights reserved.</p>
      </section>
    </div>
  );
};

const styles = {
  heroSection: {
    position: "relative",
    height: "100vh",
    backgroundImage: "url('/images/home.avif')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)"
  },
  heroContent: {
    position: "relative",
    textAlign: "center",
    zIndex: 2
  },
  buttons: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "20px"
  },
  loginButton: {
    padding: "12px 25px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#2563EB",
    color: "white"
  },
  registerButton: {
    padding: "12px 25px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#10B981",
    color: "white"
  },
  aboutSection: {
    padding: "100px 20px",
    textAlign: "center",
    backgroundColor: "#f4f6f8"
  },
  featuresSection: {
    padding: "100px 20px",
    textAlign: "center"
  },
  featureCards: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginTop: "30px"
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    maxWidth: "250px",
    textAlign: "center"
  },
  footerSection: {
    backgroundColor: "#111827",
    color: "white",
    textAlign: "center",
    padding: "30px 20px"
   }
};

export default Home;