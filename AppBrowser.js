import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    branch: "",
    year: "",
    skills: "",
    position: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Application Submitted Successfully!");
    console.log(formData);
  };

  return (
    <div style={styles.container}>
      <h2>Internship Application Form</h2>
      <form onSubmit={handleSubmit} style={styles.form}>

        <input type="text" name="name" placeholder="Full Name"
          value={formData.name} onChange={handleChange} required />

        <input type="email" name="email" placeholder="Email"
          value={formData.email} onChange={handleChange} required />

        <input type="tel" name="phone" placeholder="Phone Number"
          value={formData.phone} onChange={handleChange} required />

        <input type="text" name="college" placeholder="College Name"
          value={formData.college} onChange={handleChange} required />

        <input type="text" name="branch" placeholder="Branch"
          value={formData.branch} onChange={handleChange} required />

        <select name="year" value={formData.year}
          onChange={handleChange} required>
          <option value="">Select Year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>

        <input type="text" name="skills" placeholder="Skills"
          value={formData.skills} onChange={handleChange} required />

        <select name="position" value={formData.position}
          onChange={handleChange} required>
          <option value="">Select Position</option>
          <option value="Frontend Intern">Frontend Intern</option>
          <option value="Backend Intern">Backend Intern</option>
          <option value="Full Stack Intern">Full Stack Intern</option>
        </select>

        <button type="submit">Apply Now</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};

export default App;
