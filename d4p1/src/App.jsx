import React from "react";

function App() {
  const username = "Prem Sai";
  const currentYear = new Date().getFullYear();
  const skills = ["React", "JavaScript", "Python"];

  return (
    <div
      style={{
        border: "2px solid black",
        padding: "20px",
        borderRadius: "10px",
        width: "80%",
        margin: "20px auto",
        fontFamily: "Arial",
      }}
    >
      {/* ✅ 1st Child Div — Navbar Section */}
      <div
        style={{
          backgroundColor: "#282c34",
          padding: "10px",
          borderRadius: "8px",
          color: "white",
        }}
      >
        <h2>My Website</h2>
        <nav>
          <ul
            style={{
              display: "flex",
              listStyle: "none",
              gap: "15px",
              padding: 0,
            }}
          >
            <li>Home</li>
            <li>About</li>
            <li>Projects</li>
            <li>Contact</li>
          </ul>
        </nav>
      </div>

      {/* ✅ 2nd Child Div — Content Section */}
      <div style={{ marginTop: "20px" }}>
        <h3>Welcome, {username} 👋</h3>
        <p>
          This page is created using <strong>React JSX</strong>. You can
          dynamically render JavaScript expressions inside curly braces like
          this: <em>{5 + 5}</em>.
        </p>

        <h4>Your Skills:</h4>
        <ol>
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ol>

        <p>© {currentYear} — All rights reserved.</p>
      </div>
    </div>
  );
}

export default App;
