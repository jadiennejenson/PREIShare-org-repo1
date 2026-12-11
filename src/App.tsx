import { useEffect, useMemo, useState } from "react";
import type { FormEvent, MouseEvent, ReactNode } from "react";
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
  { label: "Home", path: "/dashboard", href: "/dashboard" },
  { label: "Portfolio", path: "/dashboard/portfolio", href: "/dashboard/portfolio" },
  { label: "Deals", path: "/dashboard/deals", href: "/dashboard/deals" },
  { label: "Profile", path: "/dashboard/profile", href: "/dashboard/profile" },
];

export function App() {
  const [path, setPath] = useState(
    typeof window === "undefined" ? "/dashboard" : window.location.pathname,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [dealStatus, setDealStatus] = useState("all");
  const [dealQuery, setDealQuery] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileDraft, setProfileDraft] = useState({
    name: "Sample Investor",
    email: "investor@example.com",
    phone: "(555) 555-0123",
    notifications: true,
  });

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    window.history.pushState({}, "", href);
    setPath(href);
    setMenuOpen(false);
  };

  const visibleDeals = useMemo(() => {
    const normalizedQuery = dealQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesStatus =
        dealStatus === "all" ||
        project.status.toLowerCase() === dealStatus;

      const matchesQuery =
        !normalizedQuery ||
        [project.name, project.status, project.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesStatus && matchesQuery;
    });
  }, [dealQuery, dealStatus]);

  const downloadPortfolio = () => {
    const csv = [
      "Name,Allocation,Value",
      "Sample Multifamily Fund A,40%,120000",
      "Sample Industrial Note B,35%,105000",
    ].join("\n");

    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "preishare-portfolio-snapshot.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileSaved(true);
  };

  const pageTitle =
    path === "/dashboard/portfolio"
      ? "Portfolio"
      : path === "/dashboard/deals"
        ? "Deals"
        : path === "/dashboard/profile"
          ? "Profile"
          : path === "/dashboard"
            ? "Home"
            : "Page not found";

  let page: ReactNode;

  if (path === "/dashboard/portfolio") {
    page = (
      <div className="page-stack">
        <section className="starter-hero compact">
          <p className="starter-kicker">Mock portfolio</p>
          <h1>Portfolio</h1>
          <p className="starter-intro">
            Review your placeholder investment holdings.
          </p>
          <div className="page-actions" aria-label="Portfolio actions">
            <button
              type="button"
              className="secondary-button"
              onClick={downloadPortfolio}
            >
              Download CSV
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={() => window.print()}
            >
              Print snapshot
            </button>
          </div>
        </section>

        <PortfolioTable />
      </div>
    );
  } else if (path === "/dashboard/deals") {
    page = (
      <div className="page-stack">
        <section className="starter-hero compact">
          <p className="starter-kicker">Open opportunities</p>
          <h1>Deals</h1>
          <p className="starter-intro">
            Search or filter placeholder investment opportunities.
          </p>
        </section>

        <div className="page-toolbar" aria-label="Deal filters">
          <label className="toolbar-field">
            <span>Search deals</span>
            <input
              type="search"
              value={dealQuery}
              onChange={(event) => setDealQuery(event.target.value)}
              placeholder="Name, status, or tag"
            />
          </label>

          <label className="toolbar-field">
            <span>Status</span>
            <select
              value={dealStatus}
              onChange={(event) => setDealStatus(event.target.value)}
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="planned">Planned</option>
              <option value="completed">Completed</option>
            </select>
          </label>

          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              setDealQuery("");
              setDealStatus("all");
            }}
          >
            Clear filters
          </button>
        </div>

        {visibleDeals.length === 0 ? (
          <section className="empty-state-card">
            <h2>No deals match</h2>
            <p>Try a different name, tag, or status.</p>
          </section>
        ) : (
          <section className="property-grid" aria-label="Filtered deals">
            {visibleDeals.map((project) => (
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
  } else if (path === "/dashboard/profile") {
    page = (
      <section className="profile-card" aria-label="Investor profile">
        <div className="profile-card__avatar" aria-hidden="true">
          {profileDraft.name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </div>

        <form className="profile-form" onSubmit={saveProfile}>
          <div className="profile-field">
            <label htmlFor="profile-name">Name</label>
            <input
              id="profile-name"
              value={profileDraft.name}
              onChange={(event) => {
                setProfileDraft({ ...profileDraft, name: event.target.value });
                setProfileSaved(false);
              }}
            />
          </div>

          <div className="profile-field">
            <label htmlFor="profile-email">Email</label>
            <input
              id="profile-email"
              type="email"
              value={profileDraft.email}
              onChange={(event) => {
                setProfileDraft({ ...profileDraft, email: event.target.value });
                setProfileSaved(false);
              }}
            />
          </div>

          <div className="profile-field">
            <label htmlFor="profile-phone">Phone</label>
            <input
              id="profile-phone"
              type="tel"
              value={profileDraft.phone}
              onChange={(event) => {
                setProfileDraft({ ...profileDraft, phone: event.target.value });
                setProfileSaved(false);
              }}
            />
          </div>

          <label className="profile-toggle">
            <input
              type="checkbox"
              checked={profileDraft.notifications}
              onChange={(event) => {
                setProfileDraft({
                  ...profileDraft,
                  notifications: event.target.checked,
                });
                setProfileSaved(false);
              }}
            />
            <span>Email notifications</span>
          </label>

          <div className="page-actions">
            <button type="submit" className="primary-button">
              Save profile
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setProfileDraft({
                  name: "Sample Investor",
                  email: "investor@example.com",
                  phone: "(555) 555-0123",
                  notifications: true,
                });
                setProfileSaved(false);
              }}
            >
              Reset
            </button>
          </div>

          <p className="profile-feedback" role="status" aria-live="polite">
            {profileSaved
              ? "Profile changes saved for this session."
              : "Mock profile data — changes are not stored."}
          </p>
        </form>
      </section>
    );
  } else if (path === "/dashboard" || path === "/") {
    const activeProjects = getProjectsByStatus(projects, "active");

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
  } else {
    page = (
      <section className="empty-state-card">
        <h1>Page not found</h1>
        <p>The requested dashboard page does not exist.</p>
        <a
          className="starter-link primary-button"
          href="/dashboard"
          onClick={(event) => navigate(event, "/dashboard")}
        >
          Return to Home
        </a>
      </section>
    );
  }

  return (
    <div className={`dashboard-shell ${menuOpen ? "nav-open" : ""}`}>
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand-row">
          <a
            className="sidebar-brand"
            href="/dashboard"
            aria-label="PREIshare home"
            onClick={(event) => navigate(event, "/dashboard")}
          >
            <span className="starter-brand-dot" aria-hidden="true" />
            <span>PREIshare</span>
          </a>

          <button
            className="mobile-nav-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="dashboard-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>

        <nav
          id="dashboard-navigation"
          className="sidebar-nav"
          aria-label="Investor navigation"
        >
          <ul>
            {navItems.map((item) => {
              const isActive =
                item.path === "/dashboard"
                  ? path === "/" || path === "/dashboard"
                  : path === item.path;

              return (
                <li key={item.path}>
                  <a
                    href={item.href}
                    className={isActive ? "active" : ""}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => navigate(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      <div className="dashboard-workspace">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-header__eyebrow">Investor workspace</p>
            <h1>{pageTitle}</h1>
          </div>
          <span className="dashboard-status">Mock data</span>
        </header>

        <main className="dashboard-main">{page}</main>
      </div>
    </div>
  );
}

export default App;
