import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./ProjectDetails.css";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  // Mock data (replace later with API call)
  const allProjects = [
    {
      id: 1,
      title: "ArthicTrail",
      techStack: ["Java", "Spring Boot", "React", "MySQL"],
      description:
        "A financial tracking app that helps users manage income and expenses with charts and filters.",
      features: [
        "User authentication",
        "Expense tracking",
        "Data export (CSV, Excel)",
      ],
      team: [
        { name: "Baliram Gadle", role: "Backend Developer" },
        { name: "Ankita Rane", role: "Frontend Developer" },
      ],
    },
    {
      id: 2,
      title: "PassionTextEditor",
      techStack: ["HTML", "CSS", "JavaScript"],
      description:
        "A web-based text editor supporting themes, auto-indent, and live preview.",
      features: ["Syntax highlighting", "Theme switcher", "Auto-indent"],
      team: [
        { name: "Baliram Gadle", role: "Full Stack Developer" },
        { name: "Rohit Patil", role: "UI Designer" },
      ],
    },
    {
      id: 3,
      title: "Customer Records Manager",
      techStack: ["Java", "JSP", "MySQL"],
      description:
        "Dynamic CRUD application to manage customer records with search and filter options.",
      features: [
        "Create, update, delete customer data",
        "Database connectivity with JDBC",
        "Session management",
      ],
      team: [{ name: "Baliram Gadle", role: "Backend Developer" }],
    },
  ];

  useEffect(() => {
    // Simulate fetching from DB
    const found = allProjects.find((p) => p.id === parseInt(id));
    if (found) setProject(found);
    else navigate("/projects"); // redirect if not found
  }, [id]);

  if (!project) return <p className="loading">Loading project...</p>;

  return (
    <div className="project-details-container">
      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <h1 className="logo">Project_Hub</h1>
        <button
          className="nav-btn logout"
          onClick={() => navigate("/projects")}
        >
          Back to Projects
        </button>
      </nav>

      {/* ===== PROJECT CONTENT ===== */}
      <main className="project-details-content">
        <div className="project-card-glass">
          <h2 className="project-title">{project.title}</h2>
          <p className="project-description">{project.description}</p>

          <section className="tech-section">
            <h3>Tech Stack</h3>
            <div className="tech-list">
              {project.techStack.map((tech, i) => (
                <span key={i} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="feature-section">
            <h3>Features</h3>
            <ul className="feature-list">
              {project.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </section>

          <section className="team-section">
            <h3>Team Members</h3>
            <ul className="team-list">
              {project.team.map((m, i) => (
                <li key={i}>
                  <strong>{m.name}</strong> — {m.role}
                </li>
              ))}
            </ul>
          </section>

          <div className="actions">
            <button className="action-btn edit">Edit Project</button>
            <button className="action-btn delete">Delete Project</button>
          </div>
        </div>
      </main>
    </div>
  );
}
