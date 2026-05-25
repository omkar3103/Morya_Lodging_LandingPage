import Image from "next/image";

export default function Sanctuary() {
  return (
    <>
      {/* SECTION DIVIDER */}
      <div className="section-divider"><span>🪔</span></div>

      <section className="sanctuary-section" id="sanctuary">
        <div className="sanctuary-inner">
          <div className="section-header">
            <div className="section-eyebrow">Morya Lodging · मोरया लॉजिंग</div>
            <h2 className="section-title" style={{ fontSize: "31px" }}>Your Sanctuary in Admapur</h2>
            <p className="section-sub">Where tradition meets comfort, and every guest is welcomed with warmth and grace.</p>
          </div>

          <div className="sanctuary-grid">
            <div className="sanctuary-image-wrap">
              <div className="sanctuary-image-frame">
                <Image
                  src="/images/main_lodge.webp"
                  alt="Morya Lodging - Main Building"
                  width={600}
                  height={400}
                  sizes="(max-width: 768px) 90vw, 45vw"
                  quality={58}
                  className="sanctuary-image"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="sanctuary-content">
              <h2>Welcome Home, Pilgrim</h2>
              <p>Nestled in the heart of Admapur, Kolhapur, Morya Lodging offers you a warm and comfortable stay steps from the revered Shri Balumama Mandir. Our property combines traditional charm with modern amenities — ensuring every guest feels blessed and well-rested.</p>
              <p>With spacious grounds, clean rooms, and round-the-clock hospitality, we welcome pilgrims, families, and travellers to experience the peace of this sacred land.</p>

              <div className="sanctuary-features">
                <div className="sanctuary-feature"><span className="sanctuary-feature-icon">🅿</span>Ample Parking</div>
                <div className="sanctuary-feature"><span className="sanctuary-feature-icon">🌿</span>Garden Area</div>
                <div className="sanctuary-feature"><span className="sanctuary-feature-icon">24/7</span>24/7 Reception</div>
                <div className="sanctuary-feature"><span className="sanctuary-feature-icon">🧹</span>Clean &amp; Hygienic</div>
                <div className="sanctuary-feature"><span className="sanctuary-feature-icon">🚶</span>Near Mandir</div>
                <div className="sanctuary-feature"><span className="sanctuary-feature-icon">👨‍👩‍👧</span>Family Friendly</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
