export default function StatsBanner() {
  return (
    <section className="stats-banner">
      <div className="stats-inner">
        <div className="stats-grid" id="statsGrid">
          <div className="stat-card">
            <div className="stat-number" data-count="3">0</div>
            <div className="stat-label">Room Types</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" data-count="24">24/7</div>
            <div className="stat-label">Service</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" data-count="5">0</div>
            <div className="stat-label">Min to Mandir</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" data-count="100">0</div>
            <div className="stat-label">Happy Pilgrims+</div>
          </div>
        </div>
      </div>
    </section>
  );
}
