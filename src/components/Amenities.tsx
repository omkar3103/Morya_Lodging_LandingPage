export default function Amenities() {
  return (
    <>
      <div className="section-divider"><span>🌸</span></div>

      <section className="amenities-section" id="amenities">
        <div className="amenities-inner">
          <div className="section-header">
            <div className="section-eyebrow">Amenities · सुविधा</div>
            <h2 className="section-title">Everything You Need</h2>
            <p className="section-sub">Thoughtful comforts designed to make your pilgrimage feel like a retreat.</p>
          </div>

          <div className="amenities-grid" id="amenitiesGrid">
            <div className="amenity-card">
              <span className="amenity-icon">📶</span>
              <h3 className="amenity-name">Free WiFi</h3>
              <p className="amenity-desc">Stay connected with high-speed internet throughout the property.</p>
            </div>
            <div className="amenity-card">
              <span className="amenity-icon">🅿️</span>
              <h3 className="amenity-name">Parking</h3>
              <p className="amenity-desc">Secure, ample parking for cars and two-wheelers.</p>
            </div>
            <div className="amenity-card">
              <span className="amenity-icon" style={{ fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" }}>24/7</span>
              <h3 className="amenity-name">24/7 Reception</h3>
              <p className="amenity-desc">Round-the-clock assistance for check-ins, queries, and comfort.</p>
            </div>
            <div className="amenity-card">
              <span className="amenity-icon">🧹</span>
              <h3 className="amenity-name">Clean Rooms</h3>
              <p className="amenity-desc">Immaculately maintained rooms with daily housekeeping.</p>
            </div>
            <div className="amenity-card">
              <span className="amenity-icon">🚿</span>
              <h3 className="amenity-name">Hot Water</h3>
              <p className="amenity-desc">Available 24/7 in all rooms and bathrooms.</p>
            </div>
            <div className="amenity-card">
              <span className="amenity-icon">🛕</span>
              <h3 className="amenity-name">Temple Proximity</h3>
              <p className="amenity-desc">Just a short walk to Shri Balumama Mandir for darshan.</p>
            </div>
            <div className="amenity-card">
              <span className="amenity-icon">🔒</span>
              <h3 className="amenity-name">Security</h3>
              <p className="amenity-desc">Safe and secure premises for a worry-free stay.</p>
            </div>
            <div className="amenity-card">
              <span className="amenity-icon">🧘</span>
              <h3 className="amenity-name">Peaceful Environment</h3>
              <p className="amenity-desc">Quiet, serene atmosphere perfect for spiritual rejuvenation.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
