import { useMemo, useState } from "react";
import type { ReactNode } from "react";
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

type NavItem = {
  label: string;
  path: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/dashboard", href: "/dashboard" },
  { label: "Listings", path: "/dashboard/listings", href: "/dashboard/listings" },
  { label: "Property Search", path: "/search", href: "/search" },
  { label: "Saved Properties", path: "/saved", href: "/saved" },
];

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

  let page: ReactNode;

  if (path === "/dashboard/listings" || path === "/listings") {
    page = (
      <div className="page-stack">
        <section className="starter-hero compact">
          <p className="starter-kicker">Investment opportunities</p>
          <h1>Listings</h1>
          <p className="starter-intro">
            Explore open opportunities and review current portfolio holdings.
          </p>
        </section>

        <section className="feature-grid listings-grid">
          <DealsList />
          <PortfolioTable />
        </section>
      </div>
    );
  } else if (path === "/search") {
    page = (
      <div className="page-stack">
        <section className="starter-hero compact" id="property-search">
          <p className="starter-kicker">Discover properties</p>
          <h1>Property search</h1>
          <p className="starter-intro">
            Search by property name, status, or investment tags.
          </p>

          <div className="search-panel">
            <label htmlFor="property-search-input">Search properties</label>
            <input
              id="property-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, status, or tags"
            />
          </div>
        </section>

        {visibleProjects.length === 0 ? (
          <div className="empty-state">No properties match your search.</div>
        ) : (
          <section className="property-grid" aria-label="Search results">
            {visibleProjects.map((project) => (
              <article className="feature-card property-card" key={project.id}>
                <div className="property-card__top">
                  <span className="status-badge">{project.status}</span>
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
          </section>
        )}
      </div>
    );
  } else if (path === "/saved") {
    page = (
      <div className="page-stack">
        <section className="starter-hero compact">
          <p className="starter-kicker">Your shortlist</p>
          <h1>Saved properties</h1>
          <p className="starter-intro">
            Keep track of properties you want to revisit.
          </p>
        </section>

        <section className="quick-start empty-state-card">
          <div className="empty-state-card__icon" aria-hidden="true">★</div>
          <h2>No saved properties yet</h2>
          <p>Explore listings and add properties to your private shortlist.</p>
          <a className="starter-link primary-button" href="/search">
            Browse properties
          </a>
        </section>
      </div>
    );
  } else {
    page = (
      <div className="page-stack">
        <section className="starter-hero compact">
          <p className="starter-kicker">Monday overview</p>
          <h1>Investor Dashboard</h1>
          <p className="starter-intro">
            Review your portfolio, open deals, and recent activity.
          </p>
          <div className="starter-links">
            <a href="/dashboard/listings">View listings</a>
            <a href="/search">Explore properties</a>
          </div>
        </section>

        <section className="metric-grid" aria-label="Portfolio summary">
          <MetricCard
            label="Total portfolio"
            value="$300,000"
            hint="Sample value"
          />
          <MetricCard
            label="Active deals"
            value="2"
            hint="Open opportunities"
          />
          <MetricCard
            label="Properties"
            value="4"
            hint="Current holdings"
          />
          <MetricCard
            label="Planned"
            value={String(countByStatus(projects, "planned"))}
            hint="Upcoming investments"
          />
        </section>

        <div className="dashboard-columns">
          <PortfolioSummary
            totalLabel="$300,000"
            holdings={[
              {
                id: "h1",
                name: "Sample Multifamily Fund A",
                allocationLabel: "40%",
                valueLabel: "$120,000",
              },
              {
                id: "h2",
                name: "Sample Industrial Note B",
                allocationLabel: "35%",
                valueLabel: "$105,000",
              },
            ]}
          />

          <RecentActivity
            isSampleData
            items={[
              {
                id: "a1",
                title: "Distribution posted",
                detail: "Sample Multifamily Fund A",
                dateLabel: "Mar 1, 2026",
              },
              {
                id: "a2",
                title: "Capital call notice",
                detail: "Sample Industrial Note B",
                dateLabel: "Feb 18, 2026",
              },
            ]}
          />
        </div>

        <div className="dashboard-columns">
          <DealsList />
          {activeProjects.length === 0 ? (
            <div className="quick-start empty-state">
              No active properties are available.
            </div>
          ) : (
            <PortfolioTable />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="starter-page">
      <header className="starter-header">
        <a className="starter-brand" href="/dashboard" aria-label="PREIshare home">
          <span className="starter-brand-dot" aria-hidden="true" />
          <span>PREIshare</span>
        </a>

        <nav className="starter-nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive =
              item.path === "/dashboard"
                ? path === "/" || path === "/dashboard"
                : path === item.path || path.includes(item.path);

            return (
              <a
                key={item.path}
                href={item.href}
                className={isActive ? "active" : ""}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="starter-actions">
          <a href="/search" className="theme-toggle">
            Find properties
          </a>
        </div>
      </header>

      <main className="starter-main">{page}</main>
    </div>
  );
}

export default App;
