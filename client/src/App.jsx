import React, { useEffect, useMemo, useState } from 'react';
import { api, auth } from './lib/api.js';
import TopBanner from './components/TopBanner.jsx';
import SearchBar from './components/SearchBar.jsx';
import ImageGrid from './components/ImageGrid.jsx';
import HistoryPanel from './components/HistoryPanel.jsx';

export default function App() {
  const [user, setUser] = useState(null);
  const [topSearches, setTopSearches] = useState([]);
  const [results, setResults] = useState({ term: '', total: 0, images: [] });
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [history, setHistory] = useState([]);
  const selectedCount = useMemo(() => selectedIds.size, [selectedIds]);

  useEffect(() => {
    (async () => {
      const me = await auth.me();
      if (me?.user) setUser(me.user);
      const top = await api.getTopSearches();
      setTopSearches(top || []);
    })();
  }, []);

  async function handleSearch(term) {
    const data = await api.search(term);
    if (data?.images) {
      setResults(data);
      setSelectedIds(new Set());
      const hist = await api.getHistory();
      setHistory(hist || []);
    }
  }

  function toggleSelect(id) {
    setSelectedIds(prev => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id); else copy.add(id);
      return copy;
    });
  }

  function loginButtons() {
    return (
      <div className="login-buttons">
        <a href="/auth/google" className="btn google">Login with Google</a>
        <a href="/auth/github" className="btn github">Login with GitHub</a>
        <a href="/auth/facebook" className="btn facebook">Login with Facebook</a>
      </div>
    );
  }

  async function logout() {
    await auth.logout();
    window.location.reload();
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Image Search</h1>
        <div className="auth-area">
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <button onClick={logout} className="btn">Logout</button>
            </>
          ) : loginButtons()}
        </div>
      </header>

      <TopBanner items={topSearches} />

      {user ? (
        <>
          <SearchBar onSearch={handleSearch} />
          {results.term && (
            <div className="results-header">
              <div>
                You searched for "{results.term}" — {results.total} results.
              </div>
              <div className="selected-counter">Selected: {selectedCount} images</div>
            </div>
          )}
          <div className="content">
            <div className="main">
              <ImageGrid images={results.images} selectedIds={selectedIds} onToggle={toggleSelect} />
            </div>
            <aside className="sidebar">
              <HistoryPanel items={history} />
            </aside>
          </div>
        </>
      ) : (
        <div className="hero">
          <p>Please login to start searching images.</p>
        </div>
      )}
      <footer style={{marginTop: 24, fontSize: 12, color: '#6b7280'}}>
        <a href="https://github.com/Mridul-Tilwaliya/image-search" target="_blank" rel="noreferrer">GitHub Repo</a>
      </footer>
    </div>
  );
}


