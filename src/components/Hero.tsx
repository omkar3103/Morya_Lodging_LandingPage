import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg"></div>
      <div className="hero-image-bg" id="heroImageBg">
        <Image
          src="/images/balumama_1.webp"
          alt="Morya Lodging & Temple"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={55}
          className="hero-image-bg-img"
          style={{ objectFit: 'cover' }}
        />
        <div className="hero-image-overlay"></div>
      </div>
      <div className="hero-pattern"></div>

      {/* Gradient Orbs */}
      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>
      <div className="hero-orb hero-orb-3"></div>

      {/* Lotus Petals - dynamicly generated via BackgroundEffects */}
      <div className="hero-petals" id="heroPetals"></div>

      {/* Mandala */}
      <svg className="mandala-bg" viewBox="0 0 800 800" fill="none">
        <circle cx="400" cy="400" r="380" strokeWidth="0.7"/>
        <circle cx="400" cy="400" r="320" strokeWidth="0.4"/>
        <circle cx="400" cy="400" r="250" strokeWidth="0.7"/>
        <circle cx="400" cy="400" r="180" strokeWidth="0.4"/>
        <circle cx="400" cy="400" r="110" strokeWidth="0.7"/>
        <circle cx="400" cy="400" r="50" strokeWidth="0.4"/>
        <g strokeWidth="0.4" opacity="0.5">
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(30 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(60 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(90 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(120 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(150 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(180 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(210 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(240 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(270 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(300 400 400)"/>
          <ellipse cx="400" cy="230" rx="12" ry="48" fill="rgba(255,107,53,0.04)" transform="rotate(330 400 400)"/>
        </g>
        <polygon points="400,60 460,200 600,180 520,300 650,400 520,500 600,620 460,600 400,740 340,600 200,620 280,500 150,400 280,300 200,180 340,200" fill="none" strokeWidth="0.3"/>
        <line x1="30" y1="400" x2="770" y2="400" strokeWidth="0.3"/>
        <line x1="400" y1="30" x2="400" y2="770" strokeWidth="0.3"/>
      </svg>

      <div className="hero-inner" id="heroContent">
        <div className="hero-badge" id="heroBadge">
          <span className="hero-badge-dot"></span>
          Shri Balumama Mandir · Admapur, Kolhapur
        </div>

        <h1 className="hero-title-line section-title-hero" id="heroTitle">
          Morya Lodging
        </h1>

        <div className="hero-divider" id="heroDivider">
          <span className="hero-divider-line"></span>
          <span className="hero-divider-icon">🔔</span>
          <span className="hero-divider-line"></span>
        </div>

        <div className="hero-quote" id="heroQuote">
          <span className="hero-quote-icon">🪷</span>
          <p className="hero-quote-text">&quot;A sanctuary of warmth, faith, and rest —<br/>Jay Balumama 🙏&quot;</p>
        </div>

        <div className="hero-btns" id="heroBtns">
          <button className="btn-primary" data-booking-trigger type="button">
            <span className="circle-hover-container"></span>
            ☎ Call Now · Book Your Stay
          </button>
          <button className="btn-outline" data-scroll-target="#rooms" type="button">
            <span className="circle-hover-container"></span>
            ✦ Enter Experience
          </button>
        </div>
      </div>

      <div className="scroll-indicator" id="scrollIndicator">
        <span className="scroll-text">Discover</span>
        <div className="scroll-line-wrap"><div className="scroll-line-inner"></div></div>
      </div>
    </section>
  );
}
