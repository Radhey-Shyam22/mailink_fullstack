import React, { useState } from "react";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Store form data in localStorage
    localStorage.setItem("formData", JSON.stringify(formData));
    try {
  const response = await fetch("http://127.0.0.1:8000/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        alert("Form submitted successfully!");
      } else {
        alert("Submission failed.");
      }
    } catch (error) {
      alert("Error submitting form.");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      width: "50vw", 
      minWidth: "350px", 
      maxWidth: "800px", 
      margin: "60px auto",
      padding: "3rem",
      background: "#f5f5f5",
      borderRadius: "12px",
      boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Contact Form</h2>
      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="name" style={{ display: "block", marginBottom: "0.5rem" }}>Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          style={{ width: "100%", padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
          required
        />
      </div>
      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="email" style={{ display: "block", marginBottom: "0.5rem" }}>Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          style={{ width: "100%", padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
          required
        />
      </div>
      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="phone" style={{ display: "block", marginBottom: "0.5rem" }}>Phone Number</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          style={{ width: "100%", padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
          required
        />
      </div>
      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="message" style={{ display: "block", marginBottom: "0.5rem" }}>Message</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          style={{ width: "100%", padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
          rows={4}
          required
        />
      </div>
      <button type="submit" style={{ width: "100%", padding: "0.75rem", background: "#7c3aed", color: "#fff", border: "none", borderRadius: "4px", fontWeight: "bold", fontSize: "1rem" }}>
        Submit
      </button>
    </form>
  );
};

export default Form;
