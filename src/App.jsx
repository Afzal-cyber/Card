import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      
      {/* Student Profile Card */}
      <div className="card">
        <img
          src="https://via.placeholder.com/150"
          alt="Profile"
          className="profile-img"
        />
        <h2>Afzal Khan</h2>
        <h4>Web Development</h4>
        <p className="institute">SMIT Institute</p>
        <p className="description">
          Passionate web developer learning React and modern UI design.
          I love building clean and user-friendly applications.
        </p>
        <button className="btn">Contact Me</button>
      </div>

      {/* Bonus: Teacher Card */}
      <div className="card">
        <img
          src="https://via.placeholder.com/150"
          alt="Teacher"
          className="profile-img"
        />
        <h2>Sir Majid</h2>
        <h4>JavaScript Expert</h4>
        <p className="institute">SMIT Institute</p>
        <p className="description">
          10+ years of experience in teaching programming and mentoring students
          in modern web technologies.
        </p>
        <button className="btn">Contact</button>
      </div>

    </div>
  );
}

export default App;