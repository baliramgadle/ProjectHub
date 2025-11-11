import { useEffect, useState } from "react";
import "./Projects.css";
import { useNavigate } from "react-router-dom";


export default function Projects() {
    const [projects, setProjects] = useState([]);
    const navigate = useNavigate();

  // Example mock data — replace with API call later
  useEffect(() => {
    setProjects([
      {
        id: 1,
        title: "ArthicTrail",
        techStack: ["Java", "Spring Boot", "React", "MySQL"],
        description:
          "A financial tracking app that helps users manage income and expenses.",
      },
      {
        id: 2,
        title: "PassionTextEditor",
        techStack: ["HTML", "CSS", "JavaScript"],
        description:
          "An advanced web-based text editor supporting themes, syntax highlighting, and live preview.",
      },
      {
        id: 3,
        title: "Customer Records Manager",
        techStack: ["Java", "JSP", "MySQL"],
        description:
          "Dynamic CRUD app for managing customer data efficiently and securely.",
      },
    ]);
  }, []);
  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("token");
    window.location.href = "/"; // simple redirect
  };

  return (
    <div className="projects-container">
      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <h1 className="logo">Project_Hub</h1>
        <div className="nav-links">
          <button className="nav-btn">Dashboard</button>
          <button className="nav-btn logout" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* ===== MAIN CONTENT ===== */}
      <main className="projects-content">
        <h2 className="page-title">All Projects</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.id} className="project-card">
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.description}</p>
              <div className="tech-stack">
                {p.techStack.map((tech, i) => (
                  <span key={i} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
              <button className="view-btn" onClick={() => navigate(`/Project/${p.id}`)}>View Details</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
