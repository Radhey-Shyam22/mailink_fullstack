import React from "react";

const Navbar = () => {
  return (
    <nav style={{
      background: "#7c3aed",
      color: "#fff",
      padding: "1rem 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      maxWidth: "100vw",
      boxSizing: "border-box",
      overflowX: "hidden",
      zIndex: 1000,
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        
        <a href="#" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold", fontSize: "1.1rem" }}>Home</a>
        <a href="#" style={{ color: "#fff", textDecoration: "none", marginLeft: "0.5rem" }}>Form</a>
        <a href="#" style={{ color: "#fff", textDecoration: "none", marginLeft: "0.5rem" }}>Code</a>
        <a href="#" style={{ color: "#fff", textDecoration: "none", marginLeft: "0.5rem" }}>Blog</a>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        <input type="text" placeholder="Search" style={{ padding: "0.5rem 1rem", borderRadius: "6px", border: "1px solid #a78bfa", background: "#7c3aed", color: "#fff", outline: "none" }} />
  {/* CTRL K shortcut removed */}
        {/* Add icons and dropdowns as needed */}
      </div>
    </nav>
  );
};

export default Navbar;
