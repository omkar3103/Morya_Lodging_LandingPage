const testimonials = [
  {
    quote: "A true sanctuary for the soul. The proximity to Balumama Mandir made our pilgrimage effortless. The rooms were spotless and the hospitality was heartfelt. We will return.",
    author: "— Anjali Deshmukh",
    role: "Pilgrim, Pune · March 2025",
  },
  {
    quote: "Simple, clean, and peaceful. Exactly what a pilgrim needs. The staff treated us like family. The walk to the temple in the morning mist was unforgettable.",
    author: "— Rajesh Patil",
    role: "Devotee, Mumbai · January 2025",
  },
  {
    quote: "We stayed in the dormitory with a group of 12 devotees. Clean, safe, and incredibly affordable. The caretaker went out of his way to help us. Jay Balumama!",
    author: "— Santosh Kulkarni",
    role: "Group Pilgrim Leader, Solapur · Feb 2025",
  },
  {
    quote: "The AC room was a blessing after a long journey. Hot water, comfortable bed, and the temple bells in the distance — perfect. Highly recommend for families.",
    author: "— Priya Jadhav",
    role: "Traveller, Nagpur · April 2025",
  },
];

export default function Testimonials() {
  return (
    <>
      <div className="section-divider"><span>🙏</span></div>

      <section className="testimonials-section" id="testimonials">
        <div className="testimonials-inner">
          <div className="section-header">
            <div className="section-eyebrow">Testimonials · प्रतिक्रिया</div>
            <h2 className="section-title">What Pilgrims Say</h2>
            <p className="section-sub">Hear from those who found peace and comfort under our roof.</p>
          </div>

          <div className="testimonials-track-wrap">
            <div className="testimonials-track" id="testimonialsTrack">
              {testimonials.map((testimonial, index) => (
                <div
                  className={`testimonial-card ${index === 0 ? "active" : ""}`}
                  data-testimonial-card
                  key={testimonial.author}
                >
                  <div className="testimonial-stars">★★★★★</div>
                  <p className="testimonial-quote">{testimonial.quote}</p>
                  <div className="testimonial-author">{testimonial.author}</div>
                  <div className="testimonial-role">{testimonial.role}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonial-nav" id="testimonialNav">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`testimonial-dot ${index === 0 ? "active" : ""}`}
                data-testimonial-dot={index}
                aria-label={`Slide ${index + 1}`}
                type="button"
              />
            ))}
          </div>
          <div className="testimonial-counter" id="testimonialCounter">1 / {testimonials.length}</div>
        </div>
      </section>
    </>
  );
}
