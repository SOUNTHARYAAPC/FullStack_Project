import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>Order App</h2>

      <div style={styles.links}>
        <Link to="/Login" style={styles.link}>Login</Link>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/todo" style={styles.link}>todo</Link>
        <Link to="/order" style={styles.link}>order</Link>
      </div>
    </nav>
  );
}

// Inline styles
const styles = {
  navbar: {
    backgroundColor: "#222",
    padding: "10px 20px",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logo: {
    margin: 0,
    fontSize: "22px"
  },
  links: {
    display: "flex",
    gap: "20px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "18px"
  }
};