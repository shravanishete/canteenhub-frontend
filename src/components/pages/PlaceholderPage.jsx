function PlaceholderPage({ icon, title, desc }) {
    return (
      <div className="placeholder-page">
        <div className="icon">{icon}</div>
        <h2>{title}</h2>
        <p>{desc}</p>
        <span className="coming-badge">Coming Soon</span>
      </div>
    );
  }