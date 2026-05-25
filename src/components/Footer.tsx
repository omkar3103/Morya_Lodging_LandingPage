export default function Footer() {
  return (
    <footer>
      <span className="footer-symbol">🪔</span>
      <span className="footer-name">Morya Lodging</span>
      <div className="footer-divider"></div>
      <div className="footer-address">Admapur, Kolhapur · Near Shri Balumama Mandir</div>
      <div className="footer-contact-line"><a href="tel:+919022397095">📞 +91 90223 97095</a></div>
      <a className="footer-email" href="mailto:sohamsutar7777@gmail.com">✉️ sohamsutar7777@gmail.com</a>

      <div className="footer-social">
        <a href="#" className="footer-social-link" aria-label="Facebook">📘</a>
        <a href="#" className="footer-social-link" aria-label="Instagram">📷</a>
        <a href="#" className="footer-social-link" aria-label="YouTube">📺</a>
        <a href="https://wa.me/919022397095" className="footer-social-link footer-social-whatsapp" aria-label="WhatsApp">💬</a>
      </div>
      <div className="footer-copy">© {new Date().getFullYear()} Morya Lodging · Jay Balumama 🙏</div>
    </footer>
  );
}
