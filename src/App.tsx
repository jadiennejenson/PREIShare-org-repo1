import { useMemo, useState } from "react";
import { AppShell } from "./components/layout/AppShell";
import { DealsList } from "./components/dashboard/DealsList";
import { MetricCard } from "./components/dashboard/MetricCard";
import { PortfolioSummary } from "./components/dashboard/PortfolioSummary";
import { PortfolioTable } from "./components/dashboard/PortfolioTable";
import { RecentActivity } from "./components/dashboard/RecentActivity";
import { projects } from "./data/projects";
import {
  countByStatus,
  formatDueDate,
  getProjectsByStatus,
} from "./utils/projectUtils";
import "./App.css";
import "./index.css";

export function App() {
  const path =
    typeof window === "undefined" ? "/dashboard" : window.location.pathname;
  const [query, setQuery] = useState("");

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return projects;

    return projects.filter((project) =>
      [project.name, project.status, project.tags.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  const activeProjects = getProjectsByStatus(projects, "active");

  let page: React.ReactNode;

  if (path === "/dashboard/listings" || path === "/listings") {
    page = (
      <div className="page-stack">
        <div className="page-heading">
          <div>
            <p className="eyebrow">Investment opportunities</p>
            <h1>Listings</h1>
          </div>
        </div>
        <DealsList />
        <PortfolioTable />
      </div>
    );
  } else if (path === "/search") {
    page = (
      <div className="page-stack">
        <div className="page-heading">
          <div>
            <p className="eyebrow">Discover properties</p>
            <h1>Property search</h1>
          </div>
        </div>

        <section className="search-panel">
          <label htmlFor="property-search">Search properties</label>
          <input
            id="property-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, status, or tags"
          />
        </section>

        {visibleProjects.length === 0 ? (
          <div className="empty-state">No properties match your search.</div>
        ) : (
          <div className="property-grid">
            {visibleProjects.map((project) => (
              <article className="property-card" key={project.id}>
                <div className="property-card__top">
                  <span className={`status-badge status-${project.status}`}>
                    {project.status}
                  </span>
                </div>
                <h2>{project.name}</h2>
                <p>Due {formatDueDate(project)}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  } else if (path === "/saved") {
    page = (
      <div className="page-stack">
        <div className="page-heading">
          <div>
            <p className="eyebrow">Your shortlist</p>
            <h1>Saved properties</h1>
          </div>
        </div>
        <section className="empty-state-card">
          <div className="empty-state-card__icon" aria-hidden="true">★</div>
          <h2>No saved properties yet</h2>
          <p>Explore listings and add properties to your private shortlist.</p>
          <a className="primary-button" href="/search">Browse properties</a>
        </section>
      </div>
    );
  } else {
    page = (
      <div className="page-stack">
        <div className="page-heading">
          <div>
            <p className="eyebrow">Monday overview</p>
            <h1>Investor Dashboard</h1>
          </div>
          <a className="secondary-button" href="/search">Explore properties</a>
        </div>

        <div className="metric-grid">
          <MetricCard label="Total portfolio" value="$300,000" hint="Sample value" />
          <MetricCard label="Active deals" value="2" hint="Open opportunities" />
          <MetricCard label="Properties" value="4" hint="Current holdings" />
          <MetricCard
            label="Planned"
            value={String(countByStatus(projects, "planned"))}
            hint="Upcoming investments"
          />
        </div>

        <PortfolioSummary
          totalLabel="$300,000"
          holdings={[
            { id: "h1", name: "Sample Multifamily Fund A", allocationLabel: "40%", valueLabel: "$120,000" },
            { id: "h2", name: "Sample Industrial Note B", allocationLabel: "35%", valueLabel: "$105,000" },
          ]}
        />

        <div className="dashboard-columns">
          <DealsList />
          <RecentActivity
            isSampleData
            items={[
              { id: "a1", title: "Distribution posted", detail: "Sample Multifamily Fund A", dateLabel: "Mar 1, 2026" },
              { id: "a2", title: "Capital call notice", detail: "Sample Industrial Note B", dateLabel: "Feb 18, 2026" },
            ]}
          />
        </div>

        <section>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Live snapshot</p>
              <h2>Active properties</h2>
            </div>
          </div>
          {activeProjects.length === 0 ? (
            <div className="empty-state">No active properties are available.</div>
          ) : (
            <PortfolioTable />
          )}
        </section>
      </div>
    );
  }

  return (
    <AppShell>
      <nav className="app-nav" aria-label="Primary navigation">
        <a className={path === "/dashboard" || path === "/" ? "active" : ""} href="/dashboard">Dashboard</a>
        <a className={path.includes("listings") ? "active" : ""} href="/dashboard/listings">Listings</a>
        <a className={path === "/search" ? "active" : ""} href="/search">Search</a>
        <a className={path === "/saved" ? "active" : ""} href="/saved">Saved</a>
      </nav>
      {page}
    </AppShell>
  );
}

export default App;
