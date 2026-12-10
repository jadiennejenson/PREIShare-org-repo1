import { useMemo, useState } from "react";
import "./App.css";
import "./index.css";
import { projects } from "./data/projects";
import {
  countByStatus,
  formatDueDate,
  getProjectsByStatus,
} from "./utils/projectUtils";
import { AppShell } from "./components/layout/AppShell";

export function App() {
  const path =
    typeof window === "undefined" ? "/" : window.location.pathname;
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return projects;
    }

    return projects.filter((project) =>
      [
        project.name,
        project.status,
        project.tags.join(" "),
      ].join(" ").toLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  const activeProjects = getProjectsByStatus(projects, "active");

  return (
    <AppShell>
      <main
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "24px",
          fontFamily: "system-ui",
        }}
      >
        <header style={{ marginBottom: 24 }}>
          <h1>PREIshare</h1>
          <nav aria-label="Primary navigation">
            <a href="/">Dashboard</a>
            {" · "}
            <a href="/search">Search properties</a>
            {" · "}
            <a href="/saved">Saved properties</a>
          </nav>
        </header>

        {path === "/" && (
          <>
            <section>
              <h2>Property overview</h2>
              <ul>
                <li>Planned: {countByStatus(projects, "planned")}</li>
                <li>Active: {countByStatus(projects, "active")}</li>
                <li>Blocked: {countByStatus(projects, "blocked")}</li>
                <li>Done: {countByStatus(projects, "done")}</li>
              </ul>
            </section>

            <section style={{ marginTop: 24 }}>
              <h2>Active properties</h2>
              {activeProjects.length === 0 ? (
                <p>No active properties are available.</p>
              ) : (
                <div
                  style={{
                    display: "grid",
                    gap: 16,
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  }}
                >
                  {activeProjects.map((project) => (
                    <article
                      key={project.id}
                      style={{
                        border: "1px solid #ddd",
                        borderRadius: 8,
                        padding: 16,
                      }}
                    >
                      <h3>{project.name}</h3>
                      <p>Status: {project.status}</p>
                      <p>Due: {formatDueDate(project)}</p>
                      <p>Tags: {project.tags.join(", ")}</p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {path === "/search" && (
          <section>
            <h2>Property search</h2>
            <label htmlFor="property-search">Search properties</label>
            <input
              id="property-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, status, or tags"
              style={{
                display: "block",
                width: "100%",
                maxWidth: 480,
                margin: "8px 0 20px",
                padding: 10,
              }}
            />

            {visibleProjects.length === 0 ? (
              <p>No properties match your search.</p>
            ) : (
              <div
                style={{
                  display: "grid",
                  gap: 16,
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                }}
              >
                {visibleProjects.map((project) => (
                  <article
                    key={project.id}
                    style={{
                      border: "1px solid #ddd",
                      borderRadius: 8,
                      padding: 16,
                    }}
                  >
                    <h3>{project.name}</h3>
                    <p>{project.status}</p>
                    <p>Tags: {project.tags.join(", ")}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {path === "/saved" && (
          <section>
            <h2>Saved properties</h2>
            <p>You have not saved any properties yet.</p>
            <p>
              <a href="/search">Search properties</a> to add one to your
              shortlist.
            </p>
          </section>
        )}
      </main>
    </AppShell>
  );
}

export default App;
