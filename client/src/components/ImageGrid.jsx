import React from 'react';

export default function ImageGrid({ images, selectedIds, onToggle }) {
  if (!images?.length) return null;
  return (
    <div className="grid">
      {images.map(img => (
        <div className="grid-item" key={img.id}>
          <label className="select-overlay">
            <input
              type="checkbox"
              checked={selectedIds.has(img.id)}
              onChange={() => onToggle(img.id)}
            />
          </label>
          <img src={img.small || img.thumb} alt={img.description} />
          <div className="meta">
            <span>{img.author}</span>
          </div>
        </div>
      ))}
    </div>
  );
}


