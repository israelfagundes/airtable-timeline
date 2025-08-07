import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import timelineItems from "./timelineItems.js";
import Timeline from "./Timeline.js";
import "./app.css";

function App() {
  const [items, setItems] = useState(timelineItems);
  const [zoom, setZoom] = useState(1);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('timeline-theme');
    return savedTheme || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('timeline-theme', theme);
  }, [theme]);

  const handleZoomIn = () => setZoom(prev => Math.min(prev * 1.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev / 1.2, 0.3));
  const handleZoomReset = () => setZoom(1);
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <div className="app">
      <header className="app-header">
        <h1>Timeline Visualization</h1>
        <div className="header-controls">
          <button 
            onClick={toggleTheme} 
            className="theme-toggle"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <div className="zoom-controls">
            <button onClick={handleZoomOut} disabled={zoom <= 0.3} title="Zoom Out">
              <span>−</span>
            </button>
            <span className="zoom-level">{Math.round(zoom * 100)}%</span>
            <button onClick={handleZoomIn} disabled={zoom >= 3} title="Zoom In">
              <span>+</span>
            </button>
            <button onClick={handleZoomReset} title="Reset Zoom">
              <span>⌂</span>
            </button>
          </div>
        </div>
      </header>
      
      <div className="timeline-instructions">
        <p>
          <strong>How to use:</strong> Drag items to move them • Drag edges to resize • Double-click to edit names • Use zoom controls to adjust view
        </p>
      </div>
      
      <Timeline items={items} setItems={setItems} zoom={zoom} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);