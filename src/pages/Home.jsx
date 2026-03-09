import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Welcome to Saffron Store</h1>
        <p style={styles.subtitle}>
          Premium quality saffron delivered to your door
        </p>
        <Link to="/products" style={styles.button}>
          Shop Now
        </Link>
      </div>

      <div style={styles.features}>
        <div style={styles.feature}>
          <h3>🌸 Premium Quality</h3>
          <p>Only the finest saffron threads from trusted sources</p>
        </div>

        <div style={styles.feature}>
          <h3>🚚 Fast Delivery</h3>
          <p>Quick and secure shipping to your location</p>
        </div>

        <div style={styles.feature}>
          <h3>💯 100% Authentic</h3>
          <p>Certified pure saffron with quality guarantee</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
  },
  hero: {
    textAlign: "center",
    padding: "60px 20px",
    backgroundColor: "#FFF8DC",
    borderRadius: "8px",
    marginBottom: "40px",
  },
  title: {
    fontSize: "48px",
    color: "#8B4513",
    marginBottom: "20px",
  },
  subtitle: {
    fontSize: "20px",
    color: "#666",
    marginBottom: "30px",
  },
  button: {
    display: "inline-block",
    backgroundColor: "#8B4513",
    color: "white",
    padding: "15px 30px",
    borderRadius: "4px",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "bold",
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
    marginTop: "40px",
  },
  feature: {
    textAlign: "center",
    padding: "30px",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
};

export default Home;
