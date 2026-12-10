import { useMemo, useState } from "react";
import { AppShell } from "./components/layout/AppShell";
import { DealsList } from "./components/dashboard/DealsList";
import { MetricCard } from "./components/dashboard/MetricCard";
import { PortfolioSummary } from "./components/dashboard/PortfolioSummary";
import { PortfolioTable } from "./components/dashboard/PortfolioTable";
import { RecentActivity } from "./components/dashboard/RecentActivity";
import "./App.css";
import "./index.css";
import { projects } from "./data/projects";
import {
  countByStatus,
  formatDueDate,
  getProjectsByStatus,
} from "./utils/projectUtils";

export function App() {
  const path =
    typeof window === "undefined" ? "/dashboard" : window.location.pathname;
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

  let page;

  if (path === "/dashboard/listings") {
    page = (
      <section>
        <h1>Listings</h1>
        <DealsList />
        <PortfolioTable />
      </section>
    );
  } else if (path === "/search") {
    page = (
      <section>
        <h1>Property search</h1>
        <input
          type="search"
          aria-label="Search properties"
          placeholder="Search PREIshare listings"
        />
      </section>
    );
  } else if (path === "/saved") {
    page = (
      <section>
        <h1>Saved properties</h1>
        <p>No saved properties yet.</p>
      </section>
    );
  } else {
    page = (
      <>
        <h1>Investor Dashboard</h1>

        <div
          style={{
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          }}
        >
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
        </div>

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
          ]}
        />

        <DealsList />
        <PortfolioTable />
      </>
    );
  }

  return (
    <AppShell>
      <nav aria-label="Primary navigation">
        <a href="/dashboard">Dashboard</a>
        {" · "}
        <a href="/dashboard/listings">Listings</a>
        {" · "}
        <a href="/search">Search</a>
        {" · "}
        <a href="/saved">Saved</a>
      </nav>
      {page}
    </AppShell>
  );
}

export default App;
