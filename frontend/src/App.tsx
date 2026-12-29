import { useEffect, useRef, useState } from "react";
import { CircleAlert, Globe2, RotateCcw, SearchX } from "lucide-react";
import { DirectoryFilters } from "./components/DirectoryFilters";
import { DirectoryState } from "./components/DirectoryState";
import { ProviderCard } from "./components/ProviderCard";
import { filterProviders } from "./filter-providers";
import { fetchProviders, type Provider } from "./providers";

type DirectoryStatus = "loading" | "ready" | "error";

export function App() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [status, setStatus] = useState<DirectoryStatus>("loading");
  const [requestVersion, setRequestVersion] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    void fetchProviders(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setProviders(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });

    return () => controller.abort();
  }, [requestVersion]);

  const categories = [
    ...new Set(providers.map((provider) => provider.category)),
  ].sort();
  const matches = filterProviders(providers, search, category);
  const hasFilters = search.length > 0 || category !== "";

  function clearFilters() {
    setSearch("");
    setCategory("");
    searchInputRef.current?.focus();
  }

  function retry() {
    setStatus("loading");
    setRequestVersion((version) => version + 1);
  }

  return (
    <>
      <header className="site-header">
        <div className="page-shell flex items-center justify-between gap-4">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>GetMyServ</span>
          </div>
          <span className="site-region">
            <Globe2 size={16} aria-hidden="true" /> United Arab Emirates
          </span>
        </div>
      </header>

      <main className="page-shell">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-copy">
            <h1 id="page-title">
              Find the right
              <br className="hidden sm:block" /> service provider.
            </h1>
            <p>
              Explore business services across the UAE and find a provider that
              fits your needs.
            </p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-grid" />
            <span className="tile tile-outline" />
            <span className="tile tile-light" />
            <span className="tile tile-purple" />
            <span className="tile tile-small" />
          </div>
        </section>

        <section aria-label="Provider results">
          <DirectoryFilters
            search={search}
            searchInputRef={searchInputRef}
            category={category}
            categories={categories}
            onSearchChange={setSearch}
            onCategoryChange={setCategory}
          />
          <div className="results-bar">
            <p className="result-count" role="status">
              {status === "ready"
                ? `${matches.length} ${matches.length === 1 ? "provider" : "providers"} found`
                : status === "loading"
                  ? "Loading providers…"
                  : ""}
            </p>
            {hasFilters && (
              <button
                className="clear-button"
                type="button"
                onClick={clearFilters}
              >
                <RotateCcw size={15} aria-hidden="true" /> Clear filters
              </button>
            )}
          </div>

          {status === "loading" && (
            <div className="provider-grid" aria-hidden="true">
              {Array.from({ length: 3 }, (_, index) => (
                <div className="provider-card skeleton" key={index}>
                  <div />
                  <div />
                  <div />
                </div>
              ))}
            </div>
          )}
          {status === "error" && (
            <div role="alert">
              <DirectoryState
                icon={CircleAlert}
                title="Couldn’t load providers"
                description="Check your connection and try again."
              >
                <button className="action-button" type="button" onClick={retry}>
                  Try again
                </button>
              </DirectoryState>
            </div>
          )}
          {status === "ready" && matches.length === 0 && (
            <DirectoryState
              icon={SearchX}
              title="No providers found"
              description={
                hasFilters
                  ? "Try a different search or category."
                  : "There are no providers in the directory yet."
              }
            />
          )}
          {status === "ready" && matches.length > 0 && (
            <ul className="provider-grid" aria-label="Service providers">
              {matches.map((provider) => (
                <li key={provider.id}>
                  <ProviderCard provider={provider} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-shell">
          GetMyServ assessment · Sample providers are fictional.
        </div>
      </footer>
    </>
  );
}
