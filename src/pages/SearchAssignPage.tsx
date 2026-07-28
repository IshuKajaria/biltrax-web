import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LeadResultCard } from "../components/LeadResultCard";
import { extractErrorMessage } from "../api/client";
import { LeadSearchResult, searchLeads } from "../api/leads";
import { useAuth } from "../context/AuthContext";

export function SearchAssignPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<LeadSearchResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(event: FormEvent) {
    event.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      setResults(await searchLeads(query.trim()));
    } catch (err) {
      setError(extractErrorMessage(err));
      setResults(null);
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="flex items-center justify-between bg-navy px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-gold">
            K1
          </div>
          <span className="font-semibold">Biltrax lead assignment</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="rounded-full bg-white/10 px-3 py-1">
            {user?.role} · {user?.name}
          </span>
          <button onClick={handleLogout} className="text-white/70 underline">
            Log out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="text-lg font-semibold text-navy">Find a lead to assign</h1>
        <p className="mt-1 text-sm text-gray-500">
          Search by Biltrax Lead ID, customer name, or area.
        </p>

        <form onSubmit={handleSearch} className="mt-4 flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. BTX-25321, Skyline Residency, Hinjewadi"
            className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm placeholder:text-gray-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {loading ? "Searching…" : "Search"}
          </button>
        </form>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        {results !== null && (
          <p className="mt-4 text-sm text-gray-500">
            {results.length} result{results.length === 1 ? "" : "s"} for &quot;{query}&quot;
          </p>
        )}

        <div className="mt-4 flex flex-col gap-4">
          {results?.map((lead) => <LeadResultCard key={lead.id} lead={lead} />)}
        </div>
      </main>
    </div>
  );
}
