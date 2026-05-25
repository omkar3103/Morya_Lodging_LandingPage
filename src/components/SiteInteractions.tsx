"use client";

import { useEffect, useState } from "react";

const WHATSAPP_URL = "https://wa.me/919022397095";

function scrollToTarget(selector: string, offset = 68) {
  const target = document.querySelector(selector);
  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

function animateCounter(counter: HTMLElement) {
  if (counter.dataset.animated === "true") return;
  counter.dataset.animated = "true";

  const raw = counter.dataset.count;
  if (!raw || raw === "24") {
    counter.textContent = raw === "24" ? "24/7" : counter.textContent;
    return;
  }

  const target = Number.parseInt(raw, 10);
  if (!Number.isFinite(target)) return;

  const start = performance.now();
  const duration = 1400;

  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    counter.textContent = target === 100 && progress === 1 ? "100+" : String(value);
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

function setupPreloader() {
  const loader = document.getElementById("loader");
  if (!loader) return () => {};

  const start = performance.now();
  const minVisibleMs = 1200;
  let removeTimer = 0;
  let hideTimer = 0;

  const hideLoader = () => {
    const delay = Math.max(0, minVisibleMs - (performance.now() - start));
    hideTimer = window.setTimeout(() => {
      loader.classList.add("hidden");
      removeTimer = window.setTimeout(() => loader.remove(), 1000);
    }, delay);
  };

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
  }

  return () => {
    window.removeEventListener("load", hideLoader);
    window.clearTimeout(hideTimer);
    window.clearTimeout(removeTimer);
  };
}

export default function SiteInteractions() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const cleanupPreloader = setupPreloader();
    document.body.classList.add("js-ready");

    const navbar = document.getElementById("navbar");
    const stickyBook = document.getElementById("stickyBook");
    const progress = document.getElementById("scrollProgress");
    const mobileMenu = document.getElementById("mobileMenu");
    const navToggle = document.getElementById("navToggle");

    let ticking = false;
    const updateScrollUI = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, y / max) : 0;

      navbar?.classList.toggle("scrolled", y > 80);
      stickyBook?.classList.toggle("visible", y > 520);
      if (progress) {
        progress.style.transform = `scaleX(${ratio})`;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateScrollUI);
    };

    updateScrollUI();
    window.addEventListener("scroll", onScroll, { passive: true });

    const revealTargets = document.querySelectorAll<HTMLElement>(
      [
        ".section-header",
        ".sanctuary-grid > *",
        ".room-card",
        ".amenity-card",
        ".stat-card",
        ".location-grid > *",
        ".contact-inner > *",
      ].join(",")
    );

    let revealObserver: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver?.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    }

    revealTargets.forEach((target, index) => {
      target.classList.add("reveal-item");
      target.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 55}ms`);
      if (revealObserver) revealObserver.observe(target);
      else target.classList.add("is-visible");
    });

    let counterObserver: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target as HTMLElement);
          counterObserver?.unobserve(entry.target);
        });
      }, { threshold: 0.5 });
    }

    document.querySelectorAll<HTMLElement>(".stat-number[data-count]").forEach((counter) => {
      if (counterObserver) counterObserver.observe(counter);
      else animateCounter(counter);
    });

    const roomGrid = document.getElementById("roomsGrid");
    const roomDots = document.getElementById("roomsSliderDots");
    let roomDotButtons: HTMLButtonElement[] = [];
    let onRoomGridScroll: (() => void) | null = null;

    if (roomGrid && roomDots) {
      const cards = Array.from(roomGrid.querySelectorAll<HTMLElement>(".room-card"));
      roomDots.replaceChildren();
      roomDotButtons = cards.map((card, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `rooms-slider-dot${index === 0 ? " active" : ""}`;
        dot.setAttribute("aria-label", `View room ${index + 1}`);
        dot.addEventListener("click", () => {
          card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        });
        roomDots.appendChild(dot);
        return dot;
      });

      let roomsTicking = false;
      const updateRoomDots = () => {
        const center = roomGrid.scrollLeft + roomGrid.clientWidth / 2;
        let active = 0;
        let closest = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          const distance = Math.abs(cardCenter - center);
          if (distance < closest) {
            closest = distance;
            active = index;
          }
        });

        roomDotButtons.forEach((dot, index) => dot.classList.toggle("active", index === active));
        roomsTicking = false;
      };

      onRoomGridScroll = () => {
        if (roomsTicking) return;
        roomsTicking = true;
        requestAnimationFrame(updateRoomDots);
      };
      roomGrid.addEventListener("scroll", onRoomGridScroll, { passive: true });
    }

    const testimonialCards = Array.from(document.querySelectorAll<HTMLElement>("[data-testimonial-card]"));
    const testimonialDots = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-testimonial-dot]"));
    const testimonialCounter = document.getElementById("testimonialCounter");
    let currentTestimonial = 0;
    let testimonialTimer = 0;

    const setTestimonial = (index: number) => {
      if (!testimonialCards.length) return;
      currentTestimonial = (index + testimonialCards.length) % testimonialCards.length;

      testimonialCards.forEach((card, cardIndex) => {
        card.classList.toggle("active", cardIndex === currentTestimonial);
      });

      testimonialDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === currentTestimonial);
        dot.setAttribute("aria-pressed", String(dotIndex === currentTestimonial));
      });

      if (testimonialCounter) {
        testimonialCounter.textContent = `${currentTestimonial + 1} / ${testimonialCards.length}`;
      }
    };

    const startTestimonials = () => {
      if (testimonialCards.length < 2) return;
      window.clearInterval(testimonialTimer);
      testimonialTimer = window.setInterval(() => {
        setTestimonial(currentTestimonial + 1);
      }, 5600);
    };

    testimonialDots.forEach((dot, index) => {
      dot.setAttribute("aria-pressed", String(index === 0));
      dot.addEventListener("click", () => {
        setTestimonial(index);
        startTestimonials();
      });
    });
    startTestimonials();

    const closeMobileMenu = () => {
      mobileMenu?.classList.remove("open");
      navToggle?.classList.remove("active");
      navToggle?.setAttribute("aria-expanded", "false");
    };

    const onDocumentClick = async (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      const navButton = target.closest<HTMLElement>("#navToggle");
      if (navButton) {
        const open = !mobileMenu?.classList.contains("open");
        mobileMenu?.classList.toggle("open", open);
        navButton.classList.toggle("active", open);
        navButton.setAttribute("aria-expanded", String(open));
        return;
      }

      const bookingTrigger = target.closest<HTMLElement>("[data-booking-trigger]");
      if (bookingTrigger) {
        event.preventDefault();
        setIsModalOpen(true);
        closeMobileMenu();
        return;
      }

      const whatsAppTrigger = target.closest<HTMLElement>("[data-whatsapp-trigger]");
      if (whatsAppTrigger) {
        event.preventDefault();
        window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
        closeMobileMenu();
        return;
      }

      const scrollTrigger = target.closest<HTMLElement>("[data-scroll-target]");
      if (scrollTrigger) {
        event.preventDefault();
        scrollToTarget(scrollTrigger.dataset.scrollTarget || "#hero");
        closeMobileMenu();
        return;
      }

      const spreadTrigger = target.closest<HTMLElement>("[data-spread-toggle]");
      if (spreadTrigger) {
        roomGrid?.classList.toggle("spread-view");
        return;
      }

      const roomTrigger = target.closest<HTMLElement>("[data-room-entry]");
      if (roomTrigger) {
        event.preventDefault();
        const roomType = roomTrigger.dataset.roomEntry;
        if (!roomType) return;

        const card = roomTrigger.closest(".room-card");
        card?.classList.add("room-card-pressed");
        window.setTimeout(() => card?.classList.remove("room-card-pressed"), 420);

        const { openDoorExperience } = await import("@/utils/animations");
        openDoorExperience(roomType);
        return;
      }

      if (target.closest("#mobileMenu a")) closeMobileMenu();
    };

    document.addEventListener("click", onDocumentClick);

    const openModal = () => setIsModalOpen(true);
    window.addEventListener("openBookingModal", openModal);

    return () => {
      document.body.classList.remove("js-ready");
      cleanupPreloader();
      window.removeEventListener("scroll", onScroll);
      if (roomGrid && onRoomGridScroll) {
        roomGrid.removeEventListener("scroll", onRoomGridScroll);
      }
      window.clearInterval(testimonialTimer);
      document.removeEventListener("click", onDocumentClick);
      window.removeEventListener("openBookingModal", openModal);
      revealObserver?.disconnect();
      counterObserver?.disconnect();
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" id="scrollProgress"></div>

      <div className="sticky-book" id="stickyBook">
        <span className="sticky-book-text">🛕 Morya Lodging — Book Your Stay</span>
        <div className="sticky-book-btns">
          <button className="sticky-book-btn secondary" data-whatsapp-trigger type="button">
            <img src="/images/whatsapp_logo.webp" alt="" className="sticky-book-whatsapp-icon" width="14" height="14" /> WhatsApp
          </button>
          <button className="sticky-book-btn primary" data-booking-trigger type="button">
            ☎ Call Now
          </button>
        </div>
      </div>

      <div
        className={`modal-overlay ${isModalOpen ? "open" : ""}`}
        id="modal"
        onClick={(event) => {
          if ((event.target as HTMLElement).id === "modal") setIsModalOpen(false);
        }}
      >
        <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <button className="modal-close" onClick={() => setIsModalOpen(false)} aria-label="Close modal" type="button">✕</button>
          <span className="modal-icon">🪔</span>
          <div className="modal-eyebrow">Book Your Stay · आपले स्वागत आहे</div>
          <div className="modal-title" id="booking-title">Morya Lodging, Admapur</div>
          <div className="modal-number">+91 90223 97095</div>
          <div className="modal-hint">Tap a button below to connect with us</div>
          <a href="tel:+919022397095" className="modal-call-btn">📞 &nbsp;Tap to Call</a>
          <a href={WHATSAPP_URL} className="modal-whatsapp-btn" target="_blank" rel="noopener noreferrer">💬 &nbsp;Message on WhatsApp</a>
        </div>
      </div>
    </>
  );
}
