import React from "react";

function Projects() {
  const projects = [
    { title: "Project One", desc: "Description of project one." },
    { title: "Project Two", desc: "Description of project two." },
  ];

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <h2>Projects</h2>
        <div className="projects">
          {projects.map((p, idx) => (
            <div key={idx} className="project-card">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
