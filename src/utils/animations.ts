const roomData: Record<string, any> = {
  ac: {
    name: 'AC Comfort Room', price: '₹2,500 / night',
    desc: 'Modern comfort meets spiritual serenity. Cool, spacious, and thoughtfully appointed — your perfect sanctuary after a blessed day of pilgrimage.',
    interior: '/images/ac-room-interior.webp',
    features: ['Air Conditioning', 'Queen Bed', 'Attached Bath', 'Hot Water 24/7', 'Free WiFi', 'Clean Linen Daily'],
    hotspots: [
      { x: '25%', y: '50%', icon: '🛏️', title: 'Queen Bed', desc: 'Premium mattress with plush pillows for deep, restful sleep.' },
      { x: '80%', y: '30%', icon: '🪟', title: 'Window View', desc: 'Natural light and serene views of the sacred surroundings.' },
      { x: '60%', y: '70%', icon: '❄️', title: 'Split AC', desc: 'Precise temperature control for year-round comfort.' }
    ]
  },
  nonac: {
    name: 'Traditional Comfort Room', price: '₹1,500 / night',
    desc: 'Traditional simplicity with modern amenities. Clean, comfortable, and perfect for pilgrims seeking affordable warmth near the temple.',
    interior: '/images/nonac-room-interior.webp',
    features: ['Ceiling Fan', 'Comfortable Bed', 'Attached Bath', 'Hot Water', 'Free WiFi', 'Clean Linen'],
    hotspots: [
      { x: '30%', y: '55%', icon: '🛏️', title: 'Comfortable Bed', desc: 'Clean, comfortable bed with fresh linen daily.' },
      { x: '75%', y: '25%', icon: '🪟', title: 'Window', desc: 'Cross-ventilation with views of the serene surroundings.' },
      { x: '50%', y: '15%', icon: '🌀', title: 'Ceiling Fan', desc: 'Powerful ceiling fan for natural cooling comfort.' }
    ]
  },
  dorm: {
    name: 'Shared Dormitory', price: '₹500 / night',
    desc: 'Community living for fellow pilgrims. Safe, clean, and budget-friendly — perfect for groups of devotees.',
    interior: '/images/dormitory-interior.webp',
    features: ['Bunk Beds', 'Shared Bath', 'Secure Lockers', 'Common Area', 'Free WiFi', '24/7 Reception'],
    hotspots: [
      { x: '25%', y: '45%', icon: '🛏️', title: 'Bunk Beds', desc: 'Sturdy bunk beds with personal reading lights.' },
      { x: '75%', y: '50%', icon: '🔐', title: 'Lockers', desc: 'Secure personal lockers for your valuables.' },
      { x: '50%', y: '80%', icon: '👥', title: 'Common Area', desc: 'Shared space for connecting with fellow pilgrims.' }
    ]
  }
};

export function openDoorExperience(roomType: string) {
  const room = roomData[roomType];
  if (!room) return;

  const overlay = document.createElement('div');
  overlay.className = 'door-overlay'; overlay.id = 'doorOverlay';

  let hotspotHTML = '';
  room.hotspots.forEach((hs: any) => {
    hotspotHTML += `<div class="room-hotspot" style="left:${hs.x};top:${hs.y};">` +
      `${hs.icon}<div class="room-hotspot-tooltip"><h4>${hs.title}</h4><p>${hs.desc}</p></div></div>`;
  });
  let featuresHTML = '';
  room.features.forEach((f: string) => { featuresHTML += `<span class="room-interior-feature">${f}</span>`; });

  overlay.innerHTML =
    '<div class="door-scene"><div class="door-frame">' +
    `<div class="door-room-preview" style="background-image:url(${room.interior})"></div>` +
    '<div class="door-rays"></div>' +
    '<div class="door-light-spill"></div>' +
    '<div class="door-panel-left"><div class="door-handle-left"></div></div>' +
    '<div class="door-panel-right"><div class="door-handle-right"></div></div>' +
    '<div class="room-interior-panel">' +
    '<div class="room-interior-header">' +
    `<div class="room-interior-title">${room.name}</div>` +
    '<button class="room-interior-close" id="closeDoorBtn">✕</button>' +
    '</div>' +
    hotspotHTML +
    '<div class="room-interior-content">' +
    `<p class="room-interior-desc">${room.desc}<br><strong style="color:#D4AF37;font-size:18px;margin-top:6px;display:inline-block;">${room.price}</strong></p>` +
    `<div class="room-interior-features">${featuresHTML}</div>` +
    '<button class="room-interior-book" id="bookRoomBtn">☎ Book This Room</button>' +
    '</div></div></div></div>';

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  // Attach event listeners dynamically
  setTimeout(() => {
    document.getElementById('closeDoorBtn')?.addEventListener('click', closeDoorExperience);
    document.getElementById('bookRoomBtn')?.addEventListener('click', () => {
      closeDoorExperience();
      // Wait for React to expose openModal or we dispatch event
      window.dispatchEvent(new CustomEvent('openBookingModal'));
    });
  }, 100);

  const frame = overlay.querySelector<HTMLElement>('.door-frame');
  const hotspots = overlay.querySelectorAll<HTMLElement>('.room-hotspot');
  const features = overlay.querySelectorAll<HTMLElement>('.room-interior-feature');

  if (frame) {
    frame.style.opacity = '0';
    frame.style.transform = 'scale(0.88)';
    frame.style.transition = 'opacity 600ms ease, transform 700ms cubic-bezier(.2,.8,.2,1)';
  }

  hotspots.forEach((hotspot, index) => {
    hotspot.style.opacity = '0';
    hotspot.style.transform = 'scale(0)';
    hotspot.style.transition = `opacity 420ms ease ${index * 80}ms, transform 480ms cubic-bezier(.2,.9,.2,1.3) ${index * 80}ms`;
  });

  features.forEach((feature, index) => {
    feature.style.opacity = '0';
    feature.style.transform = 'translateY(14px)';
    feature.style.transition = `opacity 360ms ease ${index * 45}ms, transform 420ms ease ${index * 45}ms`;
  });

  requestAnimationFrame(() => {
    overlay.classList.add('active');
    if (frame) {
      frame.style.opacity = '1';
      frame.style.transform = 'scale(1)';
    }
  });

  window.setTimeout(() => {
    overlay.querySelector('.door-panel-left')?.classList.add('open');
    overlay.querySelector('.door-panel-right')?.classList.add('open');
    overlay.querySelector('.door-light-spill')?.classList.add('active');
    overlay.querySelector('.door-rays')?.classList.add('active');
    overlay.querySelector('.door-room-preview')?.classList.add('revealed');
  }, 650);

  window.setTimeout(() => {
    overlay.querySelector('.door-room-preview')?.classList.add('zoom');
  }, 1600);

  window.setTimeout(() => {
    overlay.querySelector('.room-interior-panel')?.classList.add('active');
  }, 2100);

  window.setTimeout(() => {
    hotspots.forEach((hotspot) => {
      hotspot.style.opacity = '1';
      hotspot.style.transform = 'scale(1)';
    });
  }, 2300);

  window.setTimeout(() => {
    features.forEach((feature) => {
      feature.style.opacity = '1';
      feature.style.transform = 'translateY(0)';
    });
  }, 2450);
}

export function closeDoorExperience() {
  const overlay = document.getElementById('doorOverlay');
  if (!overlay) return;

  overlay.querySelector('.room-interior-panel')?.classList.remove('active');
  overlay.querySelectorAll<HTMLElement>('.room-hotspot').forEach((hotspot) => {
    hotspot.style.opacity = '0';
    hotspot.style.transform = 'scale(0)';
  });
  overlay.querySelectorAll<HTMLElement>('.room-interior-feature').forEach((feature) => {
    feature.style.opacity = '0';
    feature.style.transform = 'translateY(14px)';
  });

  window.setTimeout(() => {
    overlay.querySelector('.door-panel-left')?.classList.remove('open');
    overlay.querySelector('.door-panel-right')?.classList.remove('open');
    overlay.querySelector('.door-light-spill')?.classList.remove('active');
    overlay.querySelector('.door-rays')?.classList.remove('active');
    const pv = overlay.querySelector('.door-room-preview');
    if (pv) {
      pv.classList.remove('zoom');
      pv.classList.remove('revealed');
    }
  }, 180);

  window.setTimeout(() => {
    const frame = overlay.querySelector<HTMLElement>('.door-frame');
    if (frame) {
      frame.style.opacity = '0';
      frame.style.transform = 'scale(0.9)';
    }
    overlay.classList.remove('active');
  }, 700);

  window.setTimeout(() => {
    overlay.remove();
    document.body.style.overflow = '';
  }, 1180);
}
