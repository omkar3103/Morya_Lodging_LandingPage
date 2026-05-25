import Image from "next/image";

export default function Rooms() {
  return (
    <>
      <div className="section-divider"><span>🌼</span></div>

      <section className="rooms-section" id="rooms">
        <div className="rooms-inner">
          <div className="section-header">
            <div className="section-eyebrow">Our Rooms · आमचे कक्ष</div>
            <h2 className="section-title">Choose Your Rest</h2>
            <p className="section-sub">Three thoughtfully designed options — whether you seek premium comfort, simple rest, or budget-friendly shelter.</p>
            <button className="spread-toggle" data-spread-toggle type="button">
              <span className="spread-toggle-icon">⊞</span> View All
            </button>
          </div>

          <div className="rooms-grid-swipe-hint" id="roomsGridHint"><span>←</span> Swipe to explore <span>→</span></div>
          <div className="rooms-slider-wrap" id="roomsSliderWrap">
            <div className="rooms-grid" id="roomsGrid">
              
              {/* AC Room */}
              <div className="room-card" data-room="ac">
                <div className="room-card-image">
                  <Image src="/images/ac_1.webp" alt="AC Room - Premium Comfort" fill sizes="(max-width: 480px) 82vw, (max-width: 1024px) 320px, 33vw" quality={55} style={{ objectFit: 'cover' }} />
                  <div className="room-card-overlay"></div>
                  <span className="room-card-badge">❄️ Premium</span>
                  <div className="room-card-price">
                    <span className="price-amount">₹2,200</span>
                    <span className="price-label">per night</span>
                  </div>
                </div>
                <div className="room-card-body">
                  <span className="room-card-icon">❄️</span>
                  <h3 className="room-card-name">AC Room</h3>
                  <p className="room-card-desc">Cool, spacious, and thoughtfully appointed — our air-conditioned rooms offer a premium retreat after a blessed day of pilgrimage.</p>
                  <ul className="room-card-features">
                    <li>Air Conditioning</li>
                    <li>Attached Bathroom</li>
                    <li>Hot Water 24/7</li>
                    <li>Comfortable Beds</li>
                    <li>Clean Linen Daily</li>
                  </ul>
                  <button className="room-card-btn enter-room-btn" data-room-entry="ac" type="button">
                    <span className="circle-hover-container"></span>
                    🚪 Enter Room →
                  </button>
                </div>
                <div className="room-card-glow"></div>
              </div>

              {/* Non-AC Room */}
              <div className="room-card" data-room="nonac">
                <div className="room-card-image">
                  <Image src="/images/non-ac-room.webp" alt="Non-AC Room - Simple Comfort" fill sizes="(max-width: 480px) 82vw, (max-width: 1024px) 320px, 33vw" quality={58} style={{ objectFit: 'cover' }} />
                  <div className="room-card-overlay"></div>
                  <span className="room-card-badge">🛏️ Standard</span>
                  <div className="room-card-price">
                    <span className="price-amount">₹1,200</span>
                    <span className="price-label">per night</span>
                  </div>
                </div>
                <div className="room-card-body">
                  <span className="room-card-icon">🛏️</span>
                  <h3 className="room-card-name">Non-AC Room</h3>
                  <p className="room-card-desc">Simple, clean, and honest — ideal for pilgrims seeking comfortable and affordable shelter steps from the mandir.</p>
                  <ul className="room-card-features">
                    <li>Ceiling Fan</li>
                    <li>Attached Bathroom</li>
                    <li>Hot Water</li>
                    <li>Clean Linen</li>
                    <li>Peaceful Atmosphere</li>
                  </ul>
                  <button className="room-card-btn enter-room-btn" data-room-entry="nonac" type="button">
                    <span className="circle-hover-container"></span>
                    🚪 Enter Room →
                  </button>
                </div>
                <div className="room-card-glow"></div>
              </div>

              {/* Dormitory */}
              <div className="room-card" data-room="dorm">
                <div className="room-card-image">
                  <Image src="/images/dormitory.webp" alt="Dormitory - Budget Friendly" fill sizes="(max-width: 480px) 82vw, (max-width: 1024px) 320px, 33vw" quality={58} style={{ objectFit: 'cover' }} />
                  <div className="room-card-overlay"></div>
                  <span className="room-card-badge">🛖 Budget</span>
                  <div className="room-card-price">
                    <span className="price-amount">₹700</span>
                    <span className="price-label">per night</span>
                  </div>
                </div>
                <div className="room-card-body">
                  <span className="room-card-icon">🛖</span>
                  <h3 className="room-card-name">Dormitory</h3>
                  <p className="room-card-desc">Perfect for groups of devotees and budget travellers — safe, clean, and welcoming. Affordable rates for all pilgrims.</p>
                  <ul className="room-card-features">
                    <li>Bunk / Single Beds</li>
                    <li>Common Bathroom</li>
                    <li>Safe Storage</li>
                    <li>Group Discounts</li>
                    <li>24/7 Reception</li>
                  </ul>
                  <button className="room-card-btn enter-room-btn" data-room-entry="dorm" type="button">
                    <span className="circle-hover-container"></span>
                    🚪 Enter Room →
                  </button>
                </div>
                <div className="room-card-glow"></div>
              </div>

            </div>
            <div className="rooms-slider-dots" id="roomsSliderDots"></div>
          </div>
        </div>
      </section>
    </>
  );
}
