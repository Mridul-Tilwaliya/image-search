import React, { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [term, setTerm] = useState('');

  function submit(e) {
    e.preventDefault();
    if (term.trim()) onSearch(term.trim());
  }

  return (
    <form onSubmit={submit} className="search-bar">
      <input
        value={term}
        onChange={e => setTerm(e.target.value)}
        placeholder="Search Unsplash for images..."
      />
      <button className="btn" type="submit">Search</button>
    </form>
  );
}


