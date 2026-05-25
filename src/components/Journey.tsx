import Image from "next/image";

export default function Journey() {
  return (
    <>
      <div className="section-divider"><span>🪔</span></div>

      <section className="journey-section" id="journey">
        <div className="journey-inner">
          <div className="section-header">
            <div className="section-eyebrow">Pilgrim&apos;s Route · पालखी यात्रा</div>
            <h2 className="section-title">Your Sacred Journey</h2>
            <p className="section-sub">From Kolhapur&apos;s grand temples to the peaceful grace of Balumama — a pilgrimage through faith and history.</p>
          </div>

          <div className="journey-carousel" id="journeyCarousel">
            <div className="journey-carousel-track" id="journeyCarouselTrack">
              {/* Kop Terminal */}
              <div className="journey-carousel-slide">
                <div className="journey-carousel-image-wrap">
                  <Image src="/images/kop-terminal.webp" alt="Kolhapur Railway Terminal" fill sizes="(max-width: 768px) 220px, 220px" quality={58} className="journey-carousel-img" style={{ objectFit: 'cover' }} />
                </div>
                <div className="journey-carousel-label">
                  <span className="journey-carousel-name">Kolhapur Stn</span>
                  <span className="journey-carousel-location">Start</span>
                </div>
              </div>

              {/* Mahalaxmi Temple */}
              <div className="journey-carousel-slide">
                <div className="journey-carousel-image-wrap">
                  <Image src="/images/mahalaxmi-temple-kolhapur.webp" alt="Mahalaxmi Temple Kolhapur" fill sizes="(max-width: 768px) 220px, 220px" quality={58} className="journey-carousel-img" style={{ objectFit: 'cover' }} />
                </div>
                <div className="journey-carousel-label">
                  <span className="journey-carousel-name">Mahalaxmi Temple</span>
                  <span className="journey-carousel-location">Kolhapur</span>
                </div>
              </div>
            
              {/* Panhala Fort */}
              <div className="journey-carousel-slide">
                <div className="journey-carousel-image-wrap">
                  <Image src="/images/panhala_fort.webp" alt="Panhala Fort" fill sizes="(max-width: 768px) 220px, 220px" quality={58} className="journey-carousel-img" style={{ objectFit: 'cover' }} />
                </div>
                <div className="journey-carousel-label">
                  <span className="journey-carousel-name">Panhala Fort</span>
                  <span className="journey-carousel-location">~55 km</span>
                </div>
              </div>

              {/* Jyotiba Temple */}
              <div className="journey-carousel-slide">
                <div className="journey-carousel-image-wrap">
                  <Image src="/images/jyotiba_temple.webp" alt="Jyotiba Temple" fill sizes="(max-width: 768px) 220px, 220px" quality={58} className="journey-carousel-img" style={{ objectFit: 'cover' }} />
                </div>
                <div className="journey-carousel-label">
                  <span className="journey-carousel-name">Jyotiba Temple</span>
                  <span className="journey-carousel-location">~75 km</span>
                </div>
              </div>

              {/* Balumama Mandir */}
              <div className="journey-carousel-slide">
                <div className="journey-carousel-image-wrap">
                  <Image src="/images/balumama_1.webp" alt="Shri Balumama Mandir" fill sizes="(max-width: 768px) 220px, 220px" quality={55} className="journey-carousel-img" style={{ objectFit: 'cover' }} />
                </div>
                <div className="journey-carousel-label">
                  <span className="journey-carousel-name">Balumama Mandir</span>
                  <span className="journey-carousel-location">Admapur</span>
                </div>
              </div>

              {/* Morya Lodging */}
              <div className="journey-carousel-slide">
                <div className="journey-carousel-image-wrap">
                  <Image src="/images/main_lodge.webp" alt="Morya Lodging" fill sizes="(max-width: 768px) 220px, 220px" quality={58} className="journey-carousel-img" style={{ objectFit: 'cover' }} />
                </div>
                <div className="journey-carousel-label">
                  <span className="journey-carousel-name">Morya Lodging</span>
                  <span className="journey-carousel-location">Your Stay 🙏</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
