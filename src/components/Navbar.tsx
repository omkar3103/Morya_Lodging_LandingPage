import Image from "next/image";

export default function Navbar() {
  return (
    <>
      <nav id="navbar">
        <a className="nav-logo" href="#">
          <div className="nav-logo-icon">
            <Image src="/images/logo.webp" alt="Morya Lodging" width={40} height={40} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
          <div className="nav-logo-text">
            Morya
            <small>Lodging · Admapur</small>
          </div>
        </a>
        <ul className="nav-links">
          <li><a href="#sanctuary">Stay</a></li>
          <li><a href="#rooms">Rooms</a></li>
          <li><a href="#testimonials">Guests</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#location">Location</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false" type="button">
          <span></span><span></span><span></span>
        </button>
        <button className="nav-cta" data-booking-trigger type="button">☎ Book Now</button>
      </nav>

      {/* Mobile Menu */}
      <div className="mobile-menu" id="mobileMenu">
        <a href="#sanctuary">Stay</a>
        <a href="#rooms">Rooms</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#gallery">Gallery</a>
        <a href="#location">Location</a>
        <a href="#contact">Contact</a>
        <button className="nav-cta" data-booking-trigger type="button">☎ Book Now</button>
      </div>
    </>
  );
}
