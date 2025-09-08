import React from "react";

export default function Education() {
  const educationData = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Greater Noida Institute Of Technology",
      year: "2024 – 2026",
      details: "Specialization in Web Technologies and Software Development.",
      percentage: "8.5 (1st Sem)"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Tilak Raj Chadha Institute Of Technology",
      year: "2021 – 2024",
      details: "Graduated with strong foundation in programming and databases.",
      percentage: "75%"
    },
    {
      degree: "Senior Secondary (12th)",
      institution: "CBSE Board",
      year: "2020",
      details: "Focused on Commerce and Mathematics.",
      percentage: "91.2%"
    }
  ];

  return (
    <section className="section" id="education">
      <div className="container">
        <h2>Education</h2>
        <ul>
          {educationData.map((edu, index) => (
            <li key={index} className="edu-card">
              <div className="edu-header">
                <h3>{edu.degree}</h3>
                <span>{edu.year}</span>
              </div>
              <p><strong>{edu.institution}</strong></p>
              <p>{edu.details}</p>
              <p> {edu.percentage}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
