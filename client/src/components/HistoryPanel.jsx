import React from 'react';

export default function HistoryPanel({ items }) {
  return (
    <div className="history">
      <h3>Search History</h3>
      {(!items || items.length === 0) && <div className="empty">No history yet.</div>}
      <ul>
        {items?.map((i, idx) => (
          <li key={idx}>
            <span className="term">{i.term}</span>
            <span className="time">{new Date(i.timestamp).toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}


