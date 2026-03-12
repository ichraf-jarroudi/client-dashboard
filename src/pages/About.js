function About() {
  const stack = [
    { name: "React 18", desc: "UI components, hooks (useState, useEffect)", color: "#61dafb" },
    { name: "React Router v6", desc: "Client-side navigation — /dashboard /clients /about", color: "#f44250" },
    { name: "Axios", desc: "HTTP client — GET /users from JSONPlaceholder API", color: "#5a29e4" },
    { name: "localStorage", desc: "Persist favorites & custom clients in browser", color: "#f7b731" },
    { name: "CSS Custom", desc: "Dark theme, grid layout, animations", color: "#4ecdc4" },
  ];

  const features = [
    { icon: "🔍", title: "Search", desc: "Real-time filter by name, email or company" },
    { icon: "⭐", title: "Favorites", desc: "Star clients, persisted in localStorage" },
    { icon: "➕", title: "Add Client", desc: "Create new clients saved locally" },
    { icon: "✏️", title: "Edit Client", desc: "Update any client's information" },
    { icon: "🗑️", title: "Delete", desc: "Remove clients with one click" },
    { icon: "📄", title: "Export CSV", desc: "Download the filtered list as CSV" },
    { icon: "📑", title: "Pagination", desc: "5 clients per page" },
    { icon: "🔀", title: "Sort", desc: "Sort by name, company or city" },
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <h2 className="about-title">About this project</h2>
        <p className="about-sub">
          A full-featured client management dashboard built to demonstrate
          React skills for job applications — state management, REST API,
          routing, and persistent storage.
        </p>
      </div>

      <section className="about-section">
        <h3 className="section-label">Tech Stack</h3>
        <div className="stack-grid">
          {stack.map(s => (
            <div className="stack-card" key={s.name} style={{ borderLeftColor: s.color }}>
              <span className="stack-name" style={{ color: s.color }}>{s.name}</span>
              <span className="stack-desc">{s.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h3 className="section-label">Features</h3>
        <div className="features-grid">
          {features.map(f => (
            <div className="feature-card" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h3 className="section-label">React Concepts Used</h3>
        <div className="concepts-list">
          {[
            ["useState", "Local state — search, clients, favorites, pagination, modal"],
            ["useEffect", "Fetch API on mount, sync localStorage on state change"],
            ["Props", "Parent → Child data flow (Dashboard → ClientList → ClientCard)"],
            ["Events", "onClick, onChange, form submit with validation"],
            ["React Router", "BrowserRouter, Routes, Route, NavLink, useNavigate"],
            ["Conditional render", "Loading spinner, empty state, modal overlay"],
            ["Array methods", ".filter() .sort() .slice() .map() for data display"],
          ].map(([concept, usage]) => (
            <div className="concept-row" key={concept}>
              <code className="concept-name">{concept}</code>
              <span className="concept-usage">{usage}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="about-footer">
        <a
          href="https://github.com/ichraf-jarroudi"
          target="_blank"
          rel="noreferrer"
          className="about-link"
        >
          🐙 github.com/ichraf-jarroudi
        </a>
        <a
          href="https://portfolio-react-ymfb.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="about-link"
        >
          🌐 portfolio-react-ymfb.vercel.app
        </a>
      </div>
    </div>
  );
}

export default About;
