export function Location() {
  return (
    <>
      <div className="section-divider"><span>🌺</span></div>
      
      <section className="location-section" id="location">
        <div className="location-inner">
          <div className="section-header">
            <div className="section-eyebrow">Location · स्थान</div>
            <h2 className="section-title" style={{ fontSize: "25px" }}>Sacred Places Nearby</h2>
            <p className="section-sub">From the divine presence of Balumama to the ancient temples of Kolhapur — explore the spiritual heart of Maharashtra.</p>
          </div>

          <div className="location-grid">
            <div className="location-map-frame">
              <iframe 
                 src="https://www.google.com/maps?q=16.4056894,74.1609358&hl=en&z=17&output=embed"             
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                title="Morya Lodging Location"
              ></iframe>
            </div>
            <div className="location-info">
              <h3>Find Us</h3>
              <p><strong>Morya Lodging</strong><br/>Near Shri Balumama Mandir, Admapur, Kolhapur, Maharashtra</p>

              <div className="location-highlight">
                <span className="location-highlight-icon">🛕</span>
                <div className="location-highlight-text">
                  <strong>Shri Balumama Mandir</strong> — just <strong>5 minutes walk</strong> from Morya Lodging. Morning and evening aarti welcome all devotees.
                </div>
              </div>

              <p>Located in the serene village of Admapur, our lodging offers easy access to Kolhapur&apos;s most revered spiritual sites, historic forts, and natural beauty.</p>

              <div className="location-nearby">
                <span className="location-nearby-tag">Mahalaxmi Temple · 40 km</span>
                <span className="location-nearby-tag">Panhala Fort · 55 km</span>
                <span className="location-nearby-tag">Jyotiba Temple · 75 km</span>
                <span className="location-nearby-tag">Margudevi Mandir</span>
                <span className="location-nearby-tag">Kolhapur City · 40 km</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <span className="contact-diya">🪔</span>
        <div className="section-eyebrow" style={{ justifyContent: "center" }}>Contact · संपर्क साधा</div>
        <h2 className="section-title" style={{ color: "var(--maroon)", fontSize: "clamp(30px,4.5vw,46px)" }}>Ready to Visit?</h2>
        <p className="contact-sub">Call us to check availability and book your stay. We are open 24/7 for all pilgrims and guests. <strong>Jay Balumama.</strong></p>
        <div className="contact-btns">
          <button className="contact-btn-primary" data-whatsapp-trigger type="button">
            <span className="circle-hover-container"></span>
            <img src="/images/whatsapp_logo.webp" alt="WhatsApp" className="contact-whatsapp-icon" width="22" height="22" />
            Book via WhatsApp
          </button>
          <a className="contact-btn-secondary" href="tel:+919022397095" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "18px" }}>☎</span>
            Call Now to Book
          </a>
        </div>
        <div className="contact-address">
          <p>
            <strong>Morya Lodging</strong><br/>
            Admapur, Kolhapur, Maharashtra<br/>
            Near Shri Balumama Mandir<br/>
            Open <strong>24 / 7</strong> for Pilgrims &amp; Guests
          </p>
        </div>
      </div>

      <svg style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "min(500px,90vw)", height: "min(500px,90vw)", opacity: 0.025, pointerEvents: "none" }} viewBox="0 0 600 600" fill="none">
        <circle cx="300" cy="300" r="280" stroke="#D4AF37" strokeWidth=".8"/>
        <circle cx="300" cy="300" r="220" stroke="#FF6B35" strokeWidth=".8"/>
        <circle cx="300" cy="300" r="160" stroke="#D4AF37" strokeWidth=".8"/>
        <circle cx="300" cy="300" r="100" stroke="#FF6B35" strokeWidth=".8"/>
        <circle cx="300" cy="300" r="50" stroke="#D4AF37" strokeWidth=".8"/>
        <line x1="20" y1="300" x2="580" y2="300" stroke="#D4AF37" strokeWidth=".4"/>
        <line x1="300" y1="20" x2="300" y2="580" stroke="#D4AF37" strokeWidth=".4"/>
        <line x1="102" y1="102" x2="498" y2="498" stroke="#D4AF37" strokeWidth=".4"/>
        <line x1="498" y1="102" x2="102" y2="498" stroke="#D4AF37" strokeWidth=".4"/>
      </svg>
    </section>
  );
}
