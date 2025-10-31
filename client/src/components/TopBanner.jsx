import React from 'react';

export default function TopBanner({ items }) {
  if (!items?.length) return null;
  return (
    <div className="top-banner">
      <strong>Top searches:</strong>
      {items.map((i, idx) => (
        <span key={idx} className="chip">{i.term} ({i.count})</span>
      ))}
    </div>
  );
}


