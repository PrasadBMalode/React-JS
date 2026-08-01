import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ background: "#0d6efd", padding: "15px" }}>
      <h2 style={{ color: "white", display: "inline" }}>
        User Management Application
      </h2>

      <Link
        style={{
          float: "right",
          background: "yellow",
          color: "black",
          padding: "10px 20px",
          border: "none",
          cursor: "pointer",
        }}
        to="/adduser"
      >
        Add User
      </Link>
    </nav>
  );
}
