import "./App.css";
import "./index.css";

export function App() {
  const path =
    typeof window === "undefined"
      ? "/"
      : window.location.pathname;

  const heading =
    path === "/saved"
      ? "Saved properties"
      : path === "/search"
        ? "Property search"
        : "PREIshare";

  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1>{heading}</h1>

      {path === "/" && (
        <section>
          <p>Find and save investment properties.</p>
          <nav aria-label="Primary navigation">
            <a href="/search">Search properties</a>
            {" · "}
            <a href="/saved">Saved properties</a>
          </nav>
        </section>
      )}

      {path === "/search" && (
        <p>Property search is available from this PREIshare screen.</p>
      )}

      {path === "/saved" && (
        <p>Sign in to view and manage your saved properties.</p>
      )}
    </main>
  );
}

export default App;
