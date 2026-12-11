/* ==========================================================================
   APEX FORGE ATHLETICS — Multi-Page Application Logic
   ========================================================================== */

(() => {
  'use strict';

  const GYM_CONTACT = {
    name: 'Apex Forge Athletics',
    email: 'adnanqasim5226@gmail.com',
    phone: '03072820877',
    whatsappUrl: 'https://wa.me/923072820877',
  };

  const STORAGE_KEY = 'apex_forge_gym_state_v1';
  const PREFILL_CONTACT_KEY = 'apex_forge_prefill_contact_v1';

  const PROGRAMS = [
    {
      id: 'prog-strength',
      title: 'Barbell Strength & Hypertrophy',
      category: 'strength',
      level: 'All Levels',
      duration: '60 min',
      calories: '420–560 kcal',
      image: 'assets/hero-gym.jpg',
      summary: 'Progressive overload blocks centered on squat, bench, deadlift, and targeted hypertrophy accessories.',
      highlights: [
        'Calibrated power racks & competition Olympic plates',
        'Structured 8-week progressive strength tracking',
        'Coach-monitored lifting mechanics and tempo control',
      ],
    },
    {
      id: 'prog-hiit',
      title: 'Metabolic HIIT & Sled Turf',
      category: 'hiit',
      level: 'Intermediate',
      duration: '45 min',
      calories: '550–780 kcal',
      image: 'assets/training-hiit.jpg',
      summary: 'High-output interval blocks pairing battle ropes, sled pushes, kettlebell complexes, and assault bikes.',
      highlights: [
        'Heart-rate zone intervals for maximal fat oxidation',
        '30m indoor sprint turf with weighted prowler sleds',
        'Low-impact scaling options available every round',
      ],
    },
    {
      id: 'prog-combat',
      title: 'Heavy Bag Boxing & Conditioning',
      category: 'combat',
      level: 'Beginner Friendly',
      duration: '50 min',
      calories: '600–820 kcal',
      image: 'assets/studio-zones.jpg',
      summary: 'Technical boxing combinations, footwork drills, and core conditioning rounds on genuine leather heavy bags.',
      highlights: [
        '10-round structured boxing & conditioning format',
        'Footwork, guard defense, and punch-power mechanics',
        'Loaner wraps & gloves available at the front desk',
      ],
    },
    {
      id: 'prog-athletic',
      title: 'Athletic Power & Kettlebells',
      category: 'strength',
      level: 'Intermediate',
      duration: '55 min',
      calories: '480–640 kcal',
      image: 'assets/training-hiit.jpg',
      summary: 'Explosive hip power, unilateral stability, and rotational core strength for all-around athletic performance.',
      highlights: [
        'Kettlebell swings, cleans, presses & Turkish get-ups',
        'Plyometric box jumps and medicine ball slams',
        'Improves posture, sprint speed, and joint resilience',
      ],
    },
    {
      id: 'prog-engine',
      title: 'Engine Builder Conditioning',
      category: 'hiit',
      level: 'All Levels',
      duration: '45 min',
      calories: '500–700 kcal',
      image: 'assets/studio-zones.jpg',
      summary: 'Team-based aerobic and anaerobic pacing circuits on rowers, ski ergs, and functional rigs.',
      highlights: [
        'Ergometer pacing strategies for sustained stamina',
        'Partner & solo heat formats to keep energy high',
        'Weekly benchmark workouts to measure progress',
      ],
    },
    {
      id: 'prog-recovery',
      title: 'Mobility, Breath & Core Reset',
      category: 'recovery',
      level: 'All Levels',
      duration: '45 min',
      calories: '180–260 kcal',
      image: 'assets/hero-gym.jpg',
      summary: 'Guided joint decompression, deep myofascial release, and active mobility flows to keep you lifting pain-free.',
      highlights: [
        'Hip, thoracic spine, and shoulder capsule mobility',
        'Deep core bracing and diaphragmatic breathwork',
        'Ideal recovery session between heavy training days',
      ],
    },
  ];

  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const SCHEDULE_CLASSES = [
    { id: 'cls-mon-1', day: 'Mon', time: '06:30', duration: '60m', title: 'Barbell Foundations', category: 'strength', coach: 'Coach Adnan Qasim', zone: 'Rack Zone A', capacity: 14, bookedBase: 9 },
    { id: 'cls-mon-2', day: 'Mon', time: '18:00', duration: '45m', title: 'Turf HIIT Burn', category: 'hiit', coach: 'Coach Hamza Tariq', zone: 'Turf Lane', capacity: 18, bookedBase: 14 },
    { id: 'cls-mon-3', day: 'Mon', time: '19:30', duration: '50m', title: 'Heavy Bag Boxing', category: 'combat', coach: 'Coach Bilal Raza', zone: 'Combat Studio', capacity: 16, bookedBase: 11 },

    { id: 'cls-tue-1', day: 'Tue', time: '07:00', duration: '45m', title: 'Engine Builder Erg', category: 'hiit', coach: 'Coach Hamza Tariq', zone: 'Cardio Rig', capacity: 16, bookedBase: 10 },
    { id: 'cls-tue-2', day: 'Tue', time: '17:30', duration: '60m', title: 'Upper Body Hypertrophy', category: 'strength', coach: 'Coach Adnan Qasim', zone: 'Rack Zone B', capacity: 14, bookedBase: 11 },
    { id: 'cls-tue-3', day: 'Tue', time: '20:00', duration: '45m', title: 'Mobility & Core Reset', category: 'recovery', coach: 'Coach Sana Malik', zone: 'Recovery Loft', capacity: 20, bookedBase: 12 },

    { id: 'cls-wed-1', day: 'Wed', time: '06:30', duration: '50m', title: 'Boxing Conditioning', category: 'combat', coach: 'Coach Bilal Raza', zone: 'Combat Studio', capacity: 16, bookedBase: 13 },
    { id: 'cls-wed-2', day: 'Wed', time: '18:30', duration: '55m', title: 'Kettlebell & Power', category: 'strength', coach: 'Coach Adnan Qasim', zone: 'Turf Lane', capacity: 15, bookedBase: 9 },
    { id: 'cls-wed-3', day: 'Wed', time: '20:00', duration: '45m', title: 'Metabolic Sweat 45', category: 'hiit', coach: 'Coach Hamza Tariq', zone: 'Main Floor', capacity: 18, bookedBase: 15 },

    { id: 'cls-thu-1', day: 'Thu', time: '07:00', duration: '60m', title: 'Lower Body Strength', category: 'strength', coach: 'Coach Adnan Qasim', zone: 'Rack Zone A', capacity: 14, bookedBase: 8 },
    { id: 'cls-thu-2', day: 'Thu', time: '18:00', duration: '50m', title: 'Striker Footwork & Bags', category: 'combat', coach: 'Coach Bilal Raza', zone: 'Combat Studio', capacity: 16, bookedBase: 12 },
    { id: 'cls-thu-3', day: 'Thu', time: '19:30', duration: '45m', title: 'Deep Stretch & Breath', category: 'recovery', coach: 'Coach Sana Malik', zone: 'Recovery Loft', capacity: 20, bookedBase: 10 },

    { id: 'cls-fri-1', day: 'Fri', time: '06:30', duration: '45m', title: 'Friday Turf Gauntlet', category: 'hiit', coach: 'Coach Hamza Tariq', zone: 'Turf Lane', capacity: 20, bookedBase: 16 },
    { id: 'cls-fri-2', day: 'Fri', time: '18:00', duration: '60m', title: 'Full Body Barbell Club', category: 'strength', coach: 'Coach Adnan Qasim', zone: 'Rack Zone A', capacity: 14, bookedBase: 10 },
    { id: 'cls-fri-3', day: 'Fri', time: '19:30', duration: '50m', title: 'Friday Night Spar & Bags', category: 'combat', coach: 'Coach Bilal Raza', zone: 'Combat Studio', capacity: 16, bookedBase: 14 },

    { id: 'cls-sat-1', day: 'Sat', time: '09:00', duration: '60m', title: 'Weekend Team Conditioning', category: 'hiit', coach: 'Coach Hamza Tariq', zone: 'Main Floor', capacity: 22, bookedBase: 15 },
    { id: 'cls-sat-2', day: 'Sat', time: '11:00', duration: '60m', title: 'Olympic Lift Clinic', category: 'strength', coach: 'Coach Adnan Qasim', zone: 'Rack Zone A', capacity: 12, bookedBase: 9 },

    { id: 'cls-sun-1', day: 'Sun', time: '10:00', duration: '45m', title: 'Sunday Mobility Flow', category: 'recovery', coach: 'Coach Sana Malik', zone: 'Recovery Loft', capacity: 20, bookedBase: 11 },
    { id: 'cls-sun-2', day: 'Sun', time: '11:30', duration: '50m', title: 'Open Bag Technical Box', category: 'combat', coach: 'Coach Bilal Raza', zone: 'Combat Studio', capacity: 16, bookedBase: 8 },
  ];

  const TRAINERS = [
    {
      id: 'tr-adnan',
      name: 'Adnan Qasim',
      initials: 'AQ',
      role: 'Head Coach & Strength Director',
      experience: '9+ Years Experience',
      bio: 'Specializes in barbell strength progression, body recomposition, and injury-smart athletic programming for beginners and competitive lifters.',
      tags: ['Strength Coaching', 'Recomposition', 'Macro Planning'],
      rate: 'Included Evaluation',
    },
    {
      id: 'tr-hamza',
      name: 'Hamza Tariq',
      initials: 'HT',
      role: 'HIIT & Conditioning Lead',
      experience: '7 Years Experience',
      bio: 'Designs high-output sled, kettlebell, and ergometer conditioning blocks focused on fat loss, stamina, and explosive speed.',
      tags: ['Metabolic HIIT', 'Sled & Turf', 'Endurance'],
      rate: '1-on-1 & Small Group',
    },
    {
      id: 'tr-bilal',
      name: 'Bilal Raza',
      initials: 'BR',
      role: 'Boxing & Combat Coach',
      experience: '8 Years Experience',
      bio: 'Former amateur boxing medalist coaching crisp hand speed, defensive footwork, pad work, and fighter conditioning.',
      tags: ['Boxing Pads', 'Footwork', 'Conditioning'],
      rate: '1-on-1 & Bag Clinics',
    },
  ];

  const PLANS = [
    {
      id: 'essential',
      name: 'Essential Floor',
      tagline: 'Full open-gym strength & cardio access',
      monthlyPrice: 4500,
      featured: false,
      features: [
        'Unlimited gym floor access (05:30 AM – 11:00 PM)',
        'Olympic lifting racks, dumbbells & cardio deck',
        'Locker rooms, showers & Wi-Fi access',
        'Monthly progress check-in',
      ],
    },
    {
      id: 'performance',
      name: 'Performance Unlimited',
      tagline: 'Open gym + unlimited group classes',
      monthlyPrice: 7500,
      featured: true,
      badge: 'Most Popular',
      features: [
        'Everything in Essential Floor',
        'Unlimited Strength, HIIT & Boxing group classes',
        'Custom BMI & macro roadmap with a coach',
        '2 guest passes per month for friends',
      ],
    },
    {
      id: 'elite',
      name: 'Apex Elite Coaching',
      tagline: 'All-access + weekly 1-on-1 personal training',
      monthlyPrice: 15000,
      featured: false,
      features: [
        'Everything in Performance Unlimited',
        '4 private 1-on-1 coaching sessions monthly',
        'Tailored nutrition & recovery protocol',
        'Priority class reservation & private locker',
      ],
    },
  ];

  const TESTIMONIALS = [
    {
      quote: 'In 14 weeks of combining Barbell Foundations with the macro targets here, I dropped 9 kg while adding 35 kg to my deadlift. The coaches actually track your form every session.',
      author: 'Zainab K.',
      meta: 'Performance Unlimited Member • -9 kg in 14 weeks',
    },
    {
      quote: 'Zero crowded waiting for racks, spotless turf, and the evening Heavy Bag Boxing classes completely transformed my stamina and stress levels after work.',
      author: 'Usman R.',
      meta: 'Apex Elite Member • 8 Months Strong',
    },
    {
      quote: 'I walked in nervous as a complete beginner. Starting with the 7-day trial and 1-on-1 evaluation gave me a clear weekly split I still stick to.',
      author: 'Daniyal M.',
      meta: 'Essential Floor Member • +6 kg Lean Mass',
    },
  ];

  const FAQS = [
    {
      q: 'How does the 7-Day Free Trial Pass work?',
      a: `Generate your pass right here on the website or message us on ${GYM_CONTACT.phone}. Present your pass code at the front desk to unlock 7 days of full floor access and 2 complimentary group classes.`,
    },
    {
      q: 'Can I freeze or change my membership plan later?',
      a: `Yes. You can upgrade, downgrade, or request a freeze anytime with zero hidden cancellation penalties by emailing ${GYM_CONTACT.email} or calling ${GYM_CONTACT.phone}.`,
    },
    {
      q: 'Are beginners welcome in group classes and barbell zones?',
      a: 'Absolutely. Every class includes movement regressions and weight scaling, and our coaches walk you through technique before adding load.',
    },
    {
      q: 'Do you offer promo codes or annual discounts?',
      a: 'Switching to Annual billing saves 20% automatically across every tier. New members can also apply promo code FIT20 or APEX20 during checkout for 20% off the first billing cycle.',
    },
  ];

  // --------------------------------------------------------------------------
  // State Persistence
  // --------------------------------------------------------------------------

  const defaultState = {
    bookedClassIds: ['cls-mon-1'],
    ptBookings: [],
    accounts: [],
    currentUser: null,
    membershipsByEmail: {},
    inquiries: [],
    newsletterEmail: '',
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        bookedClassIds: Array.isArray(parsed.bookedClassIds) ? parsed.bookedClassIds : [],
        ptBookings: Array.isArray(parsed.ptBookings) ? parsed.ptBookings : [],
        accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
        currentUser: parsed.currentUser || null,
        membershipsByEmail: parsed.membershipsByEmail && typeof parsed.membershipsByEmail === 'object' ? parsed.membershipsByEmail : {},
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        newsletterEmail: typeof parsed.newsletterEmail === 'string' ? parsed.newsletterEmail : '',
      };
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();
  let currentProgramFilter = 'all';
  let currentDay = 'Mon';
  let currentScheduleCategory = 'all';
  let currentScheduleQuery = '';
  let isAnnualBilling = false;
  let calcUnit = 'metric';
  let testimonialIndex = 0;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, isError = false) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'toast--error' : ''}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3600);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
  }

  function formatRs(amount) {
    return `Rs ${Math.round(Number(amount) || 0).toLocaleString('en-US')}`;
  }

  function generatePassCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'AF-';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      showToast(`Copied to clipboard: ${text}`);
    } catch {
      showToast(`Please copy manually: ${text}`, true);
    }
  }

  // --------------------------------------------------------------------------
  // Modal & Drawer System
  // --------------------------------------------------------------------------

  const modalBackdrop = document.getElementById('appModalBackdrop');
  const modalEyebrow = document.getElementById('appModalEyebrow');
  const modalTitle = document.getElementById('appModalTitle');
  const modalBody = document.getElementById('appModalBody');
  const bookingsDrawerBackdrop = document.getElementById('bookingsDrawerBackdrop');

  function openModal({ eyebrow, title, html }) {
    if (!modalBackdrop) return;
    modalEyebrow.textContent = eyebrow || 'Apex Forge';
    modalTitle.textContent = title || '';
    modalBody.innerHTML = html || '';
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  function openBookingsDrawer() {
    if (!bookingsDrawerBackdrop) return;
    renderBookingsDrawer();
    bookingsDrawerBackdrop.classList.add('is-open');
    bookingsDrawerBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeBookingsDrawer() {
    if (!bookingsDrawerBackdrop) return;
    bookingsDrawerBackdrop.classList.remove('is-open');
    bookingsDrawerBackdrop.setAttribute('aria-hidden', 'true');
  }

  // --------------------------------------------------------------------------
  // Programs
  // --------------------------------------------------------------------------

  function renderPrograms() {
    const grid = document.getElementById('programsGrid');
    if (!grid) return;
    const items = currentProgramFilter === 'all'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === currentProgramFilter);

    grid.innerHTML = items.map((p) => `
      <article class="program-card">
        <div class="program-card__media">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy" />
        </div>
        <div class="program-card__body">
          <div class="program-card__meta">
            <span class="badge badge--accent">${escapeHtml(p.category)}</span>
            <span>${escapeHtml(p.duration)} • ${escapeHtml(p.calories)}</span>
          </div>
          <h3 class="program-card__title">${escapeHtml(p.title)}</h3>
          <p class="program-card__desc">${escapeHtml(p.summary)}</p>
          <div class="program-card__footer">
            <span style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(p.level)}</span>
            <button type="button" class="btn btn--outline btn--sm program-detail-btn" data-program-id="${escapeHtml(p.id)}">
              Program Details →
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function openProgramModal(programId) {
    const prog = PROGRAMS.find((p) => p.id === programId);
    if (!prog) return;

    openModal({
      eyebrow: `${prog.category.toUpperCase()} • ${prog.duration}`,
      title: prog.title,
      html: `
        <p style="color:var(--text-secondary);margin-top:0;">${escapeHtml(prog.summary)}</p>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-bottom:1.1rem;">
          <span class="badge">Level: ${escapeHtml(prog.level)}</span>
          <span class="badge badge--ember">Burn: ${escapeHtml(prog.calories)}</span>
        </div>
        <h3 style="font-size:0.95rem;margin-bottom:0.6rem;">What You'll Train</h3>
        <ul class="plan-features" style="margin:0 0 1.4rem;">
          ${prog.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
          <a href="schedule.html?category=${encodeURIComponent(prog.category)}" class="btn btn--primary">
            Find ${escapeHtml(prog.category)} Classes
          </a>
          <button type="button" class="btn btn--outline" id="modalTryFreeBtn">Claim Free Trial</button>
        </div>
      `,
    });

    document.getElementById('modalTryFreeBtn')?.addEventListener('click', () => {
      closeModal();
      openFreePassModal(`Interested in ${prog.title}`);
    });
  }

  // --------------------------------------------------------------------------
  // Schedule & Bookings Drawer
  // --------------------------------------------------------------------------

  function renderDayTabs() {
    const bar = document.getElementById('dayFilterBar');
    if (!bar) return;
    bar.innerHTML = DAYS.map((day) => `
      <button type="button" class="pill-btn ${day === currentDay ? 'is-active' : ''}" data-day="${day}">
        ${day}
      </button>
    `).join('');
  }

  function renderSchedule() {
    const list = document.getElementById('scheduleList');
    if (!list) return;
    const q = currentScheduleQuery.trim().toLowerCase();

    const filtered = SCHEDULE_CLASSES.filter((cls) => {
      const matchDay = cls.day === currentDay;
      const matchCat = currentScheduleCategory === 'all' || cls.category === currentScheduleCategory;
      const matchQuery = !q || cls.title.toLowerCase().includes(q) || cls.coach.toLowerCase().includes(q) || cls.zone.toLowerCase().includes(q);
      return matchDay && matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      list.innerHTML = `
        <div class="contact-card" style="text-align:center;padding:2.2rem;">
          <p style="margin:0 0 0.85rem;color:var(--text-secondary);">No classes match your filter on ${escapeHtml(currentDay)}.</p>
          <button type="button" class="btn btn--outline btn--sm" id="resetScheduleFilterBtn">Reset Filters</button>
        </div>
      `;
      document.getElementById('resetScheduleFilterBtn')?.addEventListener('click', () => {
        currentScheduleCategory = 'all';
        currentScheduleQuery = '';
        const catSelect = document.getElementById('scheduleCategorySelect');
        const searchInput = document.getElementById('scheduleSearchInput');
        if (catSelect) catSelect.value = 'all';
        if (searchInput) searchInput.value = '';
        renderSchedule();
      });
      return;
    }

    list.innerHTML = filtered.map((cls) => {
      const isBooked = state.bookedClassIds.includes(cls.id);
      const totalBooked = Math.min(cls.capacity, cls.bookedBase + (isBooked ? 1 : 0));
      const remaining = Math.max(0, cls.capacity - totalBooked);
      const pct = Math.round((totalBooked / cls.capacity) * 100);

      return `
        <div class="class-row">
          <div class="class-row__time">
            ${escapeHtml(cls.time)}
            <span class="class-row__duration">${escapeHtml(cls.duration)}</span>
          </div>
          <div>
            <div class="class-row__title">${escapeHtml(cls.title)}</div>
            <div class="class-row__sub">${escapeHtml(cls.coach)} • ${escapeHtml(cls.zone)}</div>
          </div>
          <div>
            <span class="badge ${cls.category === 'combat' ? 'badge--ember' : 'badge--accent'}">${escapeHtml(cls.category)}</span>
          </div>
          <div class="spots-meter">
            <span>${remaining} spots left</span>
            <div class="spots-bar"><div class="spots-bar__fill" style="width:${pct}%;"></div></div>
          </div>
          <div>
            <button type="button"
              class="btn btn--sm ${isBooked ? 'btn--danger' : 'btn--primary'} toggle-book-btn"
              data-class-id="${escapeHtml(cls.id)}"
              ${!isBooked && remaining === 0 ? 'disabled' : ''}>
              ${isBooked ? 'Cancel Spot' : remaining === 0 ? 'Class Full' : 'Book Spot'}
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function toggleClassBooking(classId) {
    const cls = SCHEDULE_CLASSES.find((c) => c.id === classId);
    if (!cls) return;

    const idx = state.bookedClassIds.indexOf(classId);
    if (idx >= 0) {
      state.bookedClassIds.splice(idx, 1);
      showToast(`Cancelled ${cls.title} (${cls.day} ${cls.time})`);
    } else {
      state.bookedClassIds.push(classId);
      showToast(`Booked ${cls.title} on ${cls.day} at ${cls.time}`);
    }
    saveState();
    updateBookingsBadge();
    renderSchedule();
  }

  function updateBookingsBadge() {
    const badge = document.getElementById('bookingsCountBadge');
    const total = state.bookedClassIds.length + state.ptBookings.length;
    if (badge) badge.textContent = String(total);
  }

  function renderBookingsDrawer() {
    const body = document.getElementById('bookingsDrawerBody');
    if (!body) return;
    const classes = state.bookedClassIds
      .map((id) => SCHEDULE_CLASSES.find((c) => c.id === id))
      .filter(Boolean);

    if (classes.length === 0 && state.ptBookings.length === 0) {
      body.innerHTML = `
        <div class="contact-method" style="justify-content:center;text-align:center;padding:2rem 1rem;">
          <div>
            <div style="font-weight:700;margin-bottom:0.35rem;">No Bookings Yet</div>
            <div style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:0.9rem;">
              Reserve any group class or 1-on-1 coaching session to see it here.
            </div>
            <a href="schedule.html" class="btn btn--primary btn--sm">Browse Schedule</a>
          </div>
        </div>
      `;
      return;
    }

    const classCards = classes.map((cls) => `
      <div class="contact-method">
        <div>
          <span class="badge badge--accent" style="margin-bottom:0.35rem;">Group Class • ${escapeHtml(cls.day)} ${escapeHtml(cls.time)}</span>
          <div style="font-weight:700;">${escapeHtml(cls.title)}</div>
          <div style="font-size:0.82rem;color:var(--text-secondary);">${escapeHtml(cls.coach)} • ${escapeHtml(cls.zone)}</div>
        </div>
        <button type="button" class="btn btn--danger btn--sm drawer-cancel-class" data-class-id="${escapeHtml(cls.id)}">Cancel</button>
      </div>
    `).join('');

    const ptCards = state.ptBookings.map((pt) => `
      <div class="contact-method">
        <div>
          <span class="badge badge--ember" style="margin-bottom:0.35rem;">1-on-1 PT • ${escapeHtml(pt.date)} ${escapeHtml(pt.slot)}</span>
          <div style="font-weight:700;">Session with ${escapeHtml(pt.trainerName)}</div>
          <div style="font-size:0.82rem;color:var(--text-secondary);">Goal: ${escapeHtml(pt.goal)}</div>
        </div>
        <button type="button" class="btn btn--danger btn--sm drawer-cancel-pt" data-pt-id="${escapeHtml(pt.id)}">Cancel</button>
      </div>
    `).join('');

    body.innerHTML = classCards + ptCards;
  }

  // --------------------------------------------------------------------------
  // Trainers & PT Booking Modal
  // --------------------------------------------------------------------------

  function renderTrainers() {
    const grid = document.getElementById('trainersGrid');
    if (!grid) return;
    grid.innerHTML = TRAINERS.map((t) => `
      <article class="trainer-card">
        <div class="trainer-card__header">
          <div class="trainer-avatar" aria-hidden="true">${escapeHtml(t.initials)}</div>
          <div>
            <h3 class="trainer-card__name">${escapeHtml(t.name)}</h3>
            <div class="trainer-card__role">${escapeHtml(t.role)}</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(t.experience)}</div>
          </div>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;flex:1;">${escapeHtml(t.bio)}</p>
        <div class="trainer-tags">
          ${t.tags.map((tag) => `<span class="badge">${escapeHtml(tag)}</span>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.85rem;border-top:1px solid var(--border-subtle);gap:0.75rem;">
          <span style="font-size:0.8rem;color:var(--text-secondary);">${escapeHtml(t.rate)}</span>
          <button type="button" class="btn btn--primary btn--sm book-pt-btn" data-trainer-id="${escapeHtml(t.id)}">
            Book 1-on-1
          </button>
        </div>
      </article>
    `).join('');
  }

  function openPtBookingModal(trainerId) {
    const trainer = TRAINERS.find((t) => t.id === trainerId);
    if (!trainer) return;
    const today = new Date().toISOString().split('T')[0];

    openModal({
      eyebrow: 'Personal Training',
      title: `Book ${trainer.name}`,
      html: `
        <p style="color:var(--text-secondary);margin-top:0;">${escapeHtml(trainer.role)} — ${escapeHtml(trainer.bio)}</p>
        <form id="ptBookingForm" class="form-grid" novalidate>
          <div class="field">
            <label for="ptDate">Preferred Date *</label>
            <input type="date" id="ptDate" class="input" min="${today}" value="${today}" required />
          </div>
          <div class="field">
            <label for="ptSlot">Time Slot *</label>
            <select id="ptSlot" class="input">
              <option value="07:00 AM">07:00 AM</option>
              <option value="10:30 AM">10:30 AM</option>
              <option value="04:30 PM">04:30 PM</option>
              <option value="06:30 PM" selected>06:30 PM</option>
              <option value="08:00 PM">08:00 PM</option>
            </select>
          </div>
          <div class="field field--full">
            <label for="ptGoal">Session Focus</label>
            <select id="ptGoal" class="input">
              <option value="Strength & Barbell Form">Strength &amp; Barbell Form</option>
              <option value="Fat Loss & Conditioning">Fat Loss &amp; Conditioning</option>
              <option value="Boxing Pads & Technique">Boxing Pads &amp; Technique</option>
              <option value="Full Body Assessment">Full Body Assessment</option>
            </select>
          </div>
          <div class="field">
            <label for="ptClientName">Your Name *</label>
            <input type="text" id="ptClientName" class="input" placeholder="Full name" required />
          </div>
          <div class="field">
            <label for="ptClientPhone">Phone *</label>
            <input type="tel" id="ptClientPhone" class="input" placeholder="03XX-XXXXXXX" required />
          </div>
          <div class="field field--full">
            <button type="submit" class="btn btn--primary btn--block">Confirm 1-on-1 Session</button>
          </div>
        </form>
      `,
    });

    document.getElementById('ptBookingForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const date = document.getElementById('ptDate').value;
      const slot = document.getElementById('ptSlot').value;
      const goal = document.getElementById('ptGoal').value;
      const clientName = document.getElementById('ptClientName').value.trim();
      const clientPhone = document.getElementById('ptClientPhone').value.trim();

      if (!date || !clientName || clientPhone.length < 7) {
        showToast('Please enter your name, valid phone number, and date.', true);
        return;
      }

      state.ptBookings.push({
        id: `pt-${Date.now()}`,
        trainerId: trainer.id,
        trainerName: trainer.name,
        date,
        slot,
        goal,
        clientName,
        clientPhone,
      });
      saveState();
      updateBookingsBadge();
      closeModal();
      showToast(`1-on-1 session booked with ${trainer.name} on ${date} (${slot})`);
    });
  }

  // --------------------------------------------------------------------------
  // BMI & Macro Calculator
  // --------------------------------------------------------------------------

  function runFitnessCalculation(showErrors = false) {
    const form = document.getElementById('fitnessCalcForm');
    if (!form) return null;

    const sex = document.getElementById('calcSex').value;
    const age = Number(document.getElementById('calcAge').value);
    const activity = Number(document.getElementById('calcActivity').value);
    const goal = document.getElementById('calcGoal').value;
    const weightRaw = Number(document.getElementById('calcWeight').value);

    let heightCm;
    let weightKg;

    if (calcUnit === 'metric') {
      heightCm = Number(document.getElementById('calcHeightCm').value);
      weightKg = weightRaw;
    } else {
      const ft = Number(document.getElementById('calcHeightFt').value);
      const inches = Number(document.getElementById('calcHeightIn').value);
      heightCm = (ft * 12 + inches) * 2.54;
      weightKg = weightRaw * 0.45359237;
    }

    if (!age || age < 14 || age > 90 || !heightCm || heightCm < 110 || !weightKg || weightKg < 30) {
      if (showErrors) showToast('Enter valid age (14–90), height, and weight values.', true);
      return null;
    }

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);

    let category = 'Normal Weight';
    let badgeClass = 'badge badge--success';
    if (bmi < 18.5) {
      category = 'Underweight';
      badgeClass = 'badge';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      badgeClass = 'badge badge--ember';
    } else if (bmi >= 30) {
      category = 'Obese Range';
      badgeClass = 'badge badge--ember';
    }

    const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
    const tdee = bmr * activity;
    const goalOffset = goal === 'cut' ? -450 : goal === 'bulk' ? 350 : 0;
    const targetCalories = Math.max(1200, Math.round(tdee + goalOffset));

    const proteinG = Math.round(weightKg * 2.1);
    const fatG = Math.round((targetCalories * 0.26) / 9);
    const carbsG = Math.max(40, Math.round((targetCalories - proteinG * 4 - fatG * 9) / 4));

    const badgeEl = document.getElementById('bmiCategoryBadge');
    badgeEl.textContent = category;
    badgeEl.className = badgeClass;
    document.getElementById('bmrReadout').textContent = `BMR: ${Math.round(bmr).toLocaleString()} kcal`;
    document.getElementById('bmiNumber').textContent = bmi.toFixed(1);
    document.getElementById('calorieTargetNumber').textContent = targetCalories.toLocaleString();
    document.getElementById('macroProtein').textContent = `${proteinG}g`;
    document.getElementById('macroCarbs').textContent = `${carbsG}g`;
    document.getElementById('macroFats').textContent = `${fatG}g`;

    const markerPct = Math.min(96, Math.max(4, ((bmi - 14) / (36 - 14)) * 100));
    document.getElementById('bmiMarker').style.left = `${markerPct}%`;

    return { bmi: bmi.toFixed(1), category, targetCalories, proteinG, carbsG, fatG, goal };
  }

  function setCalculatorUnit(unit) {
    if (unit === calcUnit) return;
    calcUnit = unit;
    document.getElementById('unitMetricBtn')?.classList.toggle('is-active', unit === 'metric');
    document.getElementById('unitImperialBtn')?.classList.toggle('is-active', unit === 'imperial');

    const metricWrap = document.getElementById('metricHeightWrap');
    const imperialWrap = document.getElementById('imperialHeightWrap');
    const weightLabel = document.getElementById('calcWeightLabel');
    const weightInput = document.getElementById('calcWeight');
    if (!metricWrap || !imperialWrap || !weightLabel || !weightInput) return;

    if (unit === 'metric') {
      metricWrap.style.display = '';
      imperialWrap.style.display = 'none';
      weightLabel.textContent = 'Weight (kg)';
      weightInput.value = Math.round(Number(weightInput.value) * 0.45359237 * 2) / 2 || 76;
    } else {
      metricWrap.style.display = 'none';
      imperialWrap.style.display = '';
      weightLabel.textContent = 'Weight (lbs)';
      weightInput.value = Math.round(Number(weightInput.value) * 2.20462) || 168;
    }
    runFitnessCalculation(false);
  }

  // --------------------------------------------------------------------------
  // Member Authentication (Sign Up / Log In / Account)
  // --------------------------------------------------------------------------

  function getActiveMembership() {
    if (!state.currentUser) return null;
    return state.membershipsByEmail[state.currentUser.email] || null;
  }

  function updateAuthHeader() {
    const btn = document.getElementById('headerAuthBtn');
    const isCompact = window.innerWidth <= 560;
    if (btn) {
      if (state.currentUser) {
        const firstName = state.currentUser.name.split(/\s+/)[0] || 'Member';
        btn.textContent = `👤 ${firstName}`;
        btn.classList.remove('btn--ghost');
        btn.classList.add('btn--outline');
        btn.setAttribute('aria-label', `Member account: ${state.currentUser.name}`);
      } else {
        btn.textContent = isCompact ? 'Log In' : 'Log In / Sign Up';
        btn.classList.remove('btn--outline');
        btn.classList.add('btn--ghost');
        btn.setAttribute('aria-label', 'Log in or sign up');
      }
    }

    const bookingsBtn = document.getElementById('openBookingsDrawerBtn');
    const bookingsLabel = bookingsBtn?.querySelector('span:first-child');
    if (bookingsLabel) {
      bookingsLabel.textContent = isCompact ? 'Bookings' : 'My Bookings';
    }
  }

  function initMobileNavActions() {
    const mainNav = document.getElementById('mainNav');
    if (!mainNav || mainNav.querySelector('.mobile-nav-actions')) return;
    const wrap = document.createElement('div');
    wrap.className = 'mobile-nav-actions';
    wrap.innerHTML = `
      <button type="button" class="btn btn--primary btn--sm btn--block" id="mobileNavFreePassBtn">Claim 7-Day Free Pass</button>
    `;
    mainNav.appendChild(wrap);
    document.getElementById('mobileNavFreePassBtn')?.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      document.getElementById('menuToggleBtn')?.setAttribute('aria-expanded', 'false');
      openFreePassModal();
    });
  }

  function openAccountModal() {
    if (!state.currentUser) {
      openAuthModal({ defaultTab: 'login' });
      return;
    }
    const u = state.currentUser;
    const active = getActiveMembership();
    const totalBookings = state.bookedClassIds.length + state.ptBookings.length;

    openModal({
      eyebrow: 'Member Account',
      title: u.name,
      html: `
        <div class="contact-methods" style="margin-top:0;">
          <div class="contact-method">
            <div>
              <div class="contact-method__label">Email</div>
              <div class="contact-method__value">${escapeHtml(u.email)}</div>
            </div>
            <span class="badge badge--success">Signed In</span>
          </div>
          <div class="contact-method">
            <div>
              <div class="contact-method__label">Phone</div>
              <div class="contact-method__value">${escapeHtml(u.phone)}</div>
            </div>
            <span class="badge">${totalBookings} Bookings</span>
          </div>
          <div class="contact-method">
            <div>
              <div class="contact-method__label">Membership Plan</div>
              <div class="contact-method__value">
                ${active ? `${escapeHtml(active.planName)} (${formatRs(active.price)}/mo)` : 'No active plan yet'}
              </div>
            </div>
            ${active
              ? `<span class="badge badge--accent">${escapeHtml(active.memberId)}</span>`
              : `<a href="membership.html" class="btn btn--primary btn--sm">Join a Plan</a>`
            }
          </div>
        </div>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
          <a href="membership.html" class="btn btn--outline" style="flex:1;">Manage Membership</a>
          <button type="button" class="btn btn--danger" id="logoutMemberBtn">Log Out</button>
        </div>
      `,
    });

    document.getElementById('logoutMemberBtn')?.addEventListener('click', () => {
      const name = state.currentUser?.name || 'Member';
      state.currentUser = null;
      saveState();
      updateAuthHeader();
      renderActiveMembershipBanner();
      closeModal();
      showToast(`Logged out of ${name}.`);
    });
  }

  function openAuthModal({ defaultTab = 'login', pendingPlanId = null, notice = '' } = {}) {
    let activeTab = defaultTab === 'signup' ? 'signup' : 'login';

    function renderAuthBody() {
      const noticeHtml = notice
        ? `<div class="badge badge--ember" style="margin-bottom:1rem;display:inline-flex;white-space:normal;line-height:1.4;">${escapeHtml(notice)}</div>`
        : '';

      const loginFormHtml = `
        <form id="loginMemberForm" class="form-grid" novalidate>
          <div class="field field--full">
            <label for="loginEmail">Email Address *</label>
            <input type="email" id="loginEmail" class="input" placeholder="you@example.com" required />
          </div>
          <div class="field field--full">
            <label for="loginPassword">Password *</label>
            <input type="password" id="loginPassword" class="input" placeholder="Enter your password" required />
          </div>
          <div class="field field--full">
            <button type="submit" class="btn btn--primary btn--block">
              ${pendingPlanId ? 'Log In & Continue to Plan' : 'Log In'}
            </button>
          </div>
        </form>
      `;

      const signupFormHtml = `
        <form id="signupMemberForm" class="form-grid" novalidate>
          <div class="field">
            <label for="signupName">Full Name *</label>
            <input type="text" id="signupName" class="input" placeholder="Adnan Qasim" required />
          </div>
          <div class="field">
            <label for="signupPhone">Phone Number *</label>
            <input type="tel" id="signupPhone" class="input" placeholder="03072820877" required />
          </div>
          <div class="field field--full">
            <label for="signupEmail">Email Address *</label>
            <input type="email" id="signupEmail" class="input" placeholder="you@example.com" required />
          </div>
          <div class="field field--full">
            <label for="signupPassword">Password (min 6 characters) *</label>
            <input type="password" id="signupPassword" class="input" placeholder="Create a password" required />
          </div>
          <div class="field field--full">
            <button type="submit" class="btn btn--primary btn--block">
              ${pendingPlanId ? 'Create Account & Continue to Plan' : 'Create Member Account'}
            </button>
          </div>
        </form>
      `;

      openModal({
        eyebrow: 'Member Portal',
        title: activeTab === 'signup' ? 'Create Account' : 'Member Log In',
        html: `
          ${noticeHtml}
          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab ${activeTab === 'login' ? 'is-active' : ''}" data-auth-tab="login">Log In</button>
            <button type="button" class="auth-tab ${activeTab === 'signup' ? 'is-active' : ''}" data-auth-tab="signup">Sign Up</button>
          </div>
          ${activeTab === 'signup' ? signupFormHtml : loginFormHtml}
        `,
      });

      document.querySelectorAll('[data-auth-tab]').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          activeTab = tabBtn.getAttribute('data-auth-tab');
          renderAuthBody();
        });
      });

      document.getElementById('loginMemberForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim().toLowerCase();
        const password = document.getElementById('loginPassword').value;

        if (!isValidEmail(email) || !password) {
          showToast('Enter a valid email and password.', true);
          return;
        }

        const matched = state.accounts.find((acc) => acc.email.toLowerCase() === email && acc.password === password);
        if (!matched) {
          showToast('Account not found or incorrect password. Please sign up first.', true);
          return;
        }

        state.currentUser = {
          id: matched.id,
          name: matched.name,
          email: matched.email,
          phone: matched.phone,
        };
        saveState();
        updateAuthHeader();
        renderActiveMembershipBanner();
        closeModal();
        showToast(`Welcome back, ${matched.name}!`);

        if (pendingPlanId) {
          openCheckoutModal(pendingPlanId);
        }
      });

      document.getElementById('signupMemberForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value.trim();
        const phone = document.getElementById('signupPhone').value.trim();
        const email = document.getElementById('signupEmail').value.trim().toLowerCase();
        const password = document.getElementById('signupPassword').value;

        if (!name || phone.length < 7 || !isValidEmail(email) || password.length < 6) {
          showToast('Enter name, valid phone, email, and a password of 6+ characters.', true);
          return;
        }

        if (state.accounts.some((acc) => acc.email.toLowerCase() === email)) {
          showToast('An account with this email already exists. Please log in.', true);
          activeTab = 'login';
          renderAuthBody();
          return;
        }

        const newAccount = {
          id: generatePassCode(),
          name,
          phone,
          email,
          password,
          createdAt: new Date().toLocaleDateString(),
        };
        state.accounts.push(newAccount);
        state.currentUser = {
          id: newAccount.id,
          name: newAccount.name,
          email: newAccount.email,
          phone: newAccount.phone,
        };
        saveState();
        updateAuthHeader();
        renderActiveMembershipBanner();
        closeModal();
        showToast(`Account created for ${newAccount.name}!`);

        if (pendingPlanId) {
          openCheckoutModal(pendingPlanId);
        }
      });
    }

    renderAuthBody();
  }

  // --------------------------------------------------------------------------
  // Memberships & Checkout
  // --------------------------------------------------------------------------

  function getPlanPrice(plan) {
    return isAnnualBilling ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice;
  }

  function renderActiveMembershipBanner() {
    const banner = document.getElementById('activeMembershipBanner');
    if (!banner) return;
    const m = getActiveMembership();
    if (!m) {
      banner.style.display = 'none';
      return;
    }
    banner.style.display = 'flex';
    banner.innerHTML = `
      <div>
        <span class="badge badge--success">Active Membership</span>
        <strong style="margin-left:0.6rem;">${escapeHtml(m.planName)} (${escapeHtml(m.billing)}) • ${formatRs(m.price)}/mo</strong>
        <span style="color:var(--text-secondary);font-size:0.88rem;margin-left:0.6rem;">
          Member: ${escapeHtml(m.memberName)} • ID: ${escapeHtml(m.memberId)}
        </span>
      </div>
      <button type="button" class="btn btn--danger btn--sm" id="cancelMembershipBtn">Cancel Plan</button>
    `;

    document.getElementById('cancelMembershipBtn')?.addEventListener('click', () => {
      if (state.currentUser) {
        delete state.membershipsByEmail[state.currentUser.email];
      }
      saveState();
      renderActiveMembershipBanner();
      showToast(`Membership cancelled locally. Contact ${GYM_CONTACT.phone} for billing support.`);
    });
  }

  function renderPlans() {
    const grid = document.getElementById('plansGrid');
    if (!grid) return;
    grid.innerHTML = PLANS.map((plan) => {
      const price = getPlanPrice(plan);
      const periodNote = isAnnualBilling ? `/mo (billed ${formatRs(price * 12)}/yr)` : '/month';
      return `
        <article class="plan-card ${plan.featured ? 'plan-card--featured' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;min-height:26px;">
            <span style="font-size:0.82rem;color:var(--text-secondary);font-weight:600;">${escapeHtml(plan.tagline)}</span>
            ${plan.badge ? `<span class="badge badge--accent">${escapeHtml(plan.badge)}</span>` : ''}
          </div>
          <h3 class="trainer-card__name" style="font-size:1.8rem;margin-top:0.75rem;">${escapeHtml(plan.name)}</h3>
          <div class="plan-card__price">
            ${formatRs(price)}<small>${escapeHtml(periodNote)}</small>
          </div>
          <ul class="plan-features">
            ${plan.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
          </ul>
          <button type="button" class="btn ${plan.featured ? 'btn--primary' : 'btn--outline'} btn--block choose-plan-btn" data-plan-id="${escapeHtml(plan.id)}">
            Choose ${escapeHtml(plan.name)}
          </button>
        </article>
      `;
    }).join('');
  }

  function openCheckoutModal(planId) {
    if (!state.currentUser) {
      openAuthModal({
        defaultTab: 'signup',
        pendingPlanId: planId,
        notice: 'Sign up or log in first to join a membership plan.',
      });
      return;
    }

    const plan = PLANS.find((p) => p.id === planId);
    if (!plan) return;
    const basePrice = getPlanPrice(plan);
    const billingLabel = isAnnualBilling ? 'Annual (Save 20%)' : 'Monthly';
    let discountRate = 0;

    openModal({
      eyebrow: 'Membership Checkout',
      title: plan.name,
      html: `
        <div class="contact-method" style="margin-bottom:1.1rem;">
          <div>
            <div class="contact-method__label">${escapeHtml(billingLabel)}</div>
            <div class="contact-method__value" id="checkoutPriceText">${formatRs(basePrice)}/month</div>
          </div>
          <span class="badge badge--accent">Promo: FIT20</span>
        </div>
        <form id="checkoutForm" class="form-grid" novalidate>
          <div class="field">
            <label for="memberName">Full Name *</label>
            <input type="text" id="memberName" class="input" value="${escapeHtml(state.currentUser.name)}" required />
          </div>
          <div class="field">
            <label for="memberPhone">Phone Number *</label>
            <input type="tel" id="memberPhone" class="input" value="${escapeHtml(state.currentUser.phone)}" required />
          </div>
          <div class="field field--full">
            <label for="memberEmail">Account Email *</label>
            <input type="email" id="memberEmail" class="input" value="${escapeHtml(state.currentUser.email)}" readonly />
          </div>
          <div class="field field--full">
            <label for="promoCodeInput">Promo Code (optional — try FIT20)</label>
            <div style="display:flex;gap:0.5rem;">
              <input type="text" id="promoCodeInput" class="input" style="flex:1;" placeholder="Enter promo code" />
              <button type="button" class="btn btn--outline btn--sm" id="applyPromoBtn">Apply</button>
            </div>
          </div>
          <div class="field field--full">
            <button type="submit" class="btn btn--primary btn--block">Activate Membership</button>
          </div>
        </form>
      `,
    });

    document.getElementById('applyPromoBtn')?.addEventListener('click', () => {
      const code = document.getElementById('promoCodeInput').value.trim().toUpperCase();
      if (code === 'FIT20' || code === 'APEX20') {
        discountRate = 0.2;
        const discounted = Math.round(basePrice * (1 - discountRate));
        document.getElementById('checkoutPriceText').textContent = `${formatRs(discounted)}/first cycle (20% OFF)`;
        showToast(`Promo ${code} applied: 20% off first billing cycle!`);
      } else {
        showToast('Invalid promo code. Try FIT20 or APEX20.', true);
      }
    });

    document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const memberName = document.getElementById('memberName').value.trim();
      const memberPhone = document.getElementById('memberPhone').value.trim();
      const memberEmail = document.getElementById('memberEmail').value.trim().toLowerCase();

      if (!memberName || memberPhone.length < 7 || !isValidEmail(memberEmail)) {
        showToast('Please enter a valid name, phone number, and email address.', true);
        return;
      }

      const finalMonthly = Math.round(basePrice * (1 - discountRate));
      const memberId = state.currentUser.id || generatePassCode();

      state.membershipsByEmail[memberEmail] = {
        planId: plan.id,
        planName: plan.name,
        billing: billingLabel,
        price: finalMonthly,
        memberName,
        memberPhone,
        memberEmail,
        memberId,
        createdAt: new Date().toLocaleDateString(),
      };
      saveState();
      renderActiveMembershipBanner();
      closeModal();

      openModal({
        eyebrow: 'Welcome to Apex Forge',
        title: 'Membership Activated',
        html: `
          <p style="color:var(--text-secondary);margin-top:0;">
            Your <strong>${escapeHtml(plan.name)}</strong> pass is ready. Show Member ID <strong>${escapeHtml(memberId)}</strong> at reception.
          </p>
          <div class="contact-methods">
            <div class="contact-method">
              <div>
                <div class="contact-method__label">Member ID</div>
                <div class="contact-method__value">${escapeHtml(memberId)}</div>
              </div>
              <span class="badge badge--success">${formatRs(finalMonthly)}/mo</span>
            </div>
            <div class="contact-method">
              <div>
                <div class="contact-method__label">Gym Onboarding Desk</div>
                <div class="contact-method__value">${GYM_CONTACT.phone} • ${GYM_CONTACT.email}</div>
              </div>
            </div>
          </div>
          <a href="mailto:${GYM_CONTACT.email}?subject=${encodeURIComponent(`New Membership Activation (${memberId}) - ${plan.name}`)}&body=${encodeURIComponent(`Name: ${memberName}\nPhone: ${memberPhone}\nEmail: ${memberEmail}\nPlan: ${plan.name} (${billingLabel})\nMonthly Fee: ${formatRs(finalMonthly)}\nMember ID: ${memberId}`)}"
             class="btn btn--primary btn--block">
            Send Confirmation to ${GYM_CONTACT.email}
          </a>
        `,
      });
    });
  }

  // --------------------------------------------------------------------------
  // Free 7-Day Pass Modal
  // --------------------------------------------------------------------------

  function openFreePassModal(prefillNote = '') {
    openModal({
      eyebrow: 'Zero Commitment',
      title: 'Claim 7-Day Free Pass',
      html: `
        <p style="color:var(--text-secondary);margin-top:0;">
          Fill out your details to generate an instant 7-day all-access pass code. Direct help: <strong>${GYM_CONTACT.phone}</strong>
        </p>
        <form id="freePassModalForm" class="form-grid" novalidate>
          <div class="field">
            <label for="passName">Full Name *</label>
            <input type="text" id="passName" class="input" placeholder="Your name" required />
          </div>
          <div class="field">
            <label for="passPhone">Phone Number *</label>
            <input type="tel" id="passPhone" class="input" placeholder="03XX-XXXXXXX" required />
          </div>
          <div class="field field--full">
            <label for="passEmail">Email Address *</label>
            <input type="email" id="passEmail" class="input" placeholder="you@example.com" required />
          </div>
          <div class="field field--full">
            <label for="passGoal">Primary Goal</label>
            <input type="text" id="passGoal" class="input" value="${escapeHtml(prefillNote || 'Strength & Fat Loss')}" />
          </div>
          <div class="field field--full">
            <button type="submit" class="btn btn--primary btn--block">Generate My Free Pass</button>
          </div>
        </form>
      `,
    });

    document.getElementById('freePassModalForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('passName').value.trim();
      const phone = document.getElementById('passPhone').value.trim();
      const email = document.getElementById('passEmail').value.trim();
      const goal = document.getElementById('passGoal').value.trim();

      if (!name || phone.length < 7 || !isValidEmail(email)) {
        showToast('Please enter a valid name, phone number, and email.', true);
        return;
      }

      const passCode = generatePassCode();
      state.inquiries.unshift({
        id: passCode,
        name,
        phone,
        email,
        topic: '7-Day Free Trial Pass',
        message: goal,
        date: new Date().toLocaleString(),
      });
      state.inquiries = state.inquiries.slice(0, 5);
      saveState();
      renderRecentInquiries();
      showPassConfirmation(passCode, name, phone, email, '7-Day Free Trial Pass', goal);
    });
  }

  function showPassConfirmation(code, name, phone, email, topic, message) {
    const mailSubject = `${topic} Request [${code}] - ${name}`;
    const mailBody = `Hello Apex Forge Team,\n\nPass/Ref Code: ${code}\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nTopic: ${topic}\nDetails: ${message}`;

    openModal({
      eyebrow: 'Pass Generated',
      title: `Code: ${code}`,
      html: `
        <p style="color:var(--text-secondary);margin-top:0;">
          Your request has been saved. Present code <strong>${escapeHtml(code)}</strong> at the reception desk or send it directly to our management team:
        </p>
        <div class="contact-methods">
          <div class="contact-method">
            <div>
              <div class="contact-method__label">Phone / WhatsApp</div>
              <div class="contact-method__value">${GYM_CONTACT.phone}</div>
            </div>
            <div class="contact-method__actions">
              <a href="tel:${GYM_CONTACT.phone}" class="btn btn--outline btn--sm">Call</a>
              <a href="${GYM_CONTACT.whatsappUrl}?text=${encodeURIComponent(`Hi, I generated pass ${code} for ${topic}. Name: ${name}, Phone: ${phone}`)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">WhatsApp</a>
            </div>
          </div>
          <div class="contact-method">
            <div>
              <div class="contact-method__label">Email Desk</div>
              <div class="contact-method__value">${GYM_CONTACT.email}</div>
            </div>
            <a href="mailto:${GYM_CONTACT.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}" class="btn btn--primary btn--sm">Send Email</a>
          </div>
        </div>
      `,
    });
  }

  // --------------------------------------------------------------------------
  // Testimonials & FAQ
  // --------------------------------------------------------------------------

  function renderTestimonial() {
    const quoteEl = document.getElementById('testimonialQuote');
    if (!quoteEl) return;
    const t = TESTIMONIALS[testimonialIndex];
    quoteEl.textContent = `"${t.quote}"`;
    document.getElementById('testimonialAuthor').textContent = t.author;
    document.getElementById('testimonialMeta').textContent = t.meta;

    const dots = document.getElementById('testimonialDots');
    dots.innerHTML = TESTIMONIALS.map((_, idx) => `
      <button type="button" class="dot-btn ${idx === testimonialIndex ? 'is-active' : ''}" data-index="${idx}" aria-label="Show story ${idx + 1}"></button>
    `).join('');
  }

  function renderFaqs() {
    const list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = FAQS.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-question" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer">${escapeHtml(item.a)}</div>
      </div>
    `).join('');
  }

  // --------------------------------------------------------------------------
  // Contact Form & Recent Inquiries
  // --------------------------------------------------------------------------

  function renderRecentInquiries() {
    const wrap = document.getElementById('recentInquiriesWrap');
    if (!wrap) return;
    if (!state.inquiries.length) {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'grid';
    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);">Recent Saved Passes &amp; Inquiries</span>
        <button type="button" class="btn btn--ghost btn--sm" id="clearInquiriesBtn">Clear</button>
      </div>
      ${state.inquiries.map((inq) => `
        <div style="background:var(--bg-secondary);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);padding:0.75rem 0.9rem;font-size:0.84rem;">
          <div style="display:flex;justify-content:space-between;gap:0.5rem;">
            <strong>${escapeHtml(inq.topic)} (${escapeHtml(inq.id)})</strong>
            <span style="color:var(--text-muted);">${escapeHtml(inq.date)}</span>
          </div>
          <div style="color:var(--text-secondary);margin-top:0.2rem;">${escapeHtml(inq.name)} • ${escapeHtml(inq.phone)}</div>
        </div>
      `).join('')}
    `;

    document.getElementById('clearInquiriesBtn')?.addEventListener('click', () => {
      state.inquiries = [];
      saveState();
      renderRecentInquiries();
      showToast('Cleared saved inquiry history.');
    });
  }

  function applyContactPrefill() {
    const topicEl = document.getElementById('contactTopic');
    const messageEl = document.getElementById('contactMessage');
    if (!topicEl || !messageEl) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get('prefill') !== 'macros') return;

    try {
      const raw = localStorage.getItem(PREFILL_CONTACT_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.topic) topicEl.value = data.topic;
      if (data.message) messageEl.value = data.message;
      localStorage.removeItem(PREFILL_CONTACT_KEY);
      showToast('Loaded your BMI & macro targets into the form.');
    } catch {
      // Ignore storage errors
    }
  }

  // --------------------------------------------------------------------------
  // Event Wiring & Multi-Page Init
  // --------------------------------------------------------------------------

  function highlightActiveNav() {
    const page = document.body.getAttribute('data-page');
    if (!page) return;
    document.querySelectorAll('.nav__link[data-nav]').forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('data-nav') === page);
    });
  }

  function bindEvents() {
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const mainNav = document.getElementById('mainNav');
    menuToggleBtn?.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      menuToggleBtn.setAttribute('aria-expanded', String(open));
    });

    mainNav?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggleBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    // Programs
    document.getElementById('programFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      currentProgramFilter = btn.getAttribute('data-filter');
      document.querySelectorAll('#programFilters .pill-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderPrograms();
    });

    document.getElementById('programsGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.program-detail-btn');
      if (btn) openProgramModal(btn.getAttribute('data-program-id'));
    });

    // Schedule
    document.getElementById('dayFilterBar')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-day]');
      if (!btn) return;
      currentDay = btn.getAttribute('data-day');
      renderDayTabs();
      renderSchedule();
    });

    document.getElementById('scheduleCategorySelect')?.addEventListener('change', (e) => {
      currentScheduleCategory = e.target.value;
      renderSchedule();
    });

    document.getElementById('scheduleSearchInput')?.addEventListener('input', (e) => {
      currentScheduleQuery = e.target.value;
      renderSchedule();
    });

    document.getElementById('scheduleList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.toggle-book-btn');
      if (btn) toggleClassBooking(btn.getAttribute('data-class-id'));
    });

    // Bookings drawer (available on every page)
    document.getElementById('openBookingsDrawerBtn')?.addEventListener('click', openBookingsDrawer);
    document.getElementById('closeBookingsDrawerBtn')?.addEventListener('click', closeBookingsDrawer);
    bookingsDrawerBackdrop?.addEventListener('click', (e) => {
      if (e.target === bookingsDrawerBackdrop) closeBookingsDrawer();
    });

    document.getElementById('bookingsDrawerBody')?.addEventListener('click', (e) => {
      const classBtn = e.target.closest('.drawer-cancel-class');
      if (classBtn) {
        toggleClassBooking(classBtn.getAttribute('data-class-id'));
        renderBookingsDrawer();
        return;
      }
      const ptBtn = e.target.closest('.drawer-cancel-pt');
      if (ptBtn) {
        const ptId = ptBtn.getAttribute('data-pt-id');
        state.ptBookings = state.ptBookings.filter((p) => p.id !== ptId);
        saveState();
        updateBookingsBadge();
        renderBookingsDrawer();
        showToast('1-on-1 coaching session cancelled.');
      }
    });

    document.getElementById('clearAllBookingsBtn')?.addEventListener('click', () => {
      state.bookedClassIds = [];
      state.ptBookings = [];
      saveState();
      updateBookingsBadge();
      renderSchedule();
      renderBookingsDrawer();
      showToast('All bookings cleared.');
    });

    // Trainers
    document.getElementById('trainersGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.book-pt-btn');
      if (btn) openPtBookingModal(btn.getAttribute('data-trainer-id'));
    });

    // Calculators
    document.getElementById('unitMetricBtn')?.addEventListener('click', () => setCalculatorUnit('metric'));
    document.getElementById('unitImperialBtn')?.addEventListener('click', () => setCalculatorUnit('imperial'));
    document.getElementById('fitnessCalcForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = runFitnessCalculation(true);
      if (res) showToast(`Updated: ${res.targetCalories.toLocaleString()} kcal/day target`);
    });
    document.getElementById('fitnessCalcForm')?.addEventListener('input', () => runFitnessCalculation(false));

    document.getElementById('sendMacrosToContactBtn')?.addEventListener('click', () => {
      const res = runFitnessCalculation(true);
      if (!res) return;
      const payload = {
        topic: 'Nutrition & Macro Plan',
        message: `Hi Coach, my calculator stats: BMI ${res.bmi} (${res.category}), Goal: ${res.goal}, Daily Target: ${res.targetCalories} kcal (P: ${res.proteinG}g, C: ${res.carbsG}g, F: ${res.fatG}g). Please help me customize a meal & workout plan.`,
      };
      try {
        localStorage.setItem(PREFILL_CONTACT_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage errors
      }
      window.location.href = 'contact.html?prefill=macros';
    });

    // Billing toggle & Membership checkout
    document.getElementById('billingToggleBtn')?.addEventListener('click', (e) => {
      isAnnualBilling = !isAnnualBilling;
      const btn = e.currentTarget;
      btn.classList.toggle('is-annual', isAnnualBilling);
      btn.setAttribute('aria-pressed', String(isAnnualBilling));
      document.getElementById('monthlyLabel').style.color = isAnnualBilling ? 'var(--text-secondary)' : 'var(--text-primary)';
      document.getElementById('annualLabel').style.color = isAnnualBilling ? 'var(--text-primary)' : 'var(--text-secondary)';
      renderPlans();
    });

    document.getElementById('plansGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.choose-plan-btn');
      if (btn) openCheckoutModal(btn.getAttribute('data-plan-id'));
    });

    // Free trial CTAs (present across pages)
    ['headerFreePassBtn', 'heroFreeTrialBtn', 'cardStartTrialBtn', 'pageFreePassBtn'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', () => openFreePassModal());
    });

    // Testimonials carousel
    document.getElementById('prevTestimonialBtn')?.addEventListener('click', () => {
      testimonialIndex = (testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      renderTestimonial();
    });
    document.getElementById('nextTestimonialBtn')?.addEventListener('click', () => {
      testimonialIndex = (testimonialIndex + 1) % TESTIMONIALS.length;
      renderTestimonial();
    });
    document.getElementById('testimonialDots')?.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-index]');
      if (!dot) return;
      testimonialIndex = Number(dot.getAttribute('data-index'));
      renderTestimonial();
    });

    // FAQ accordion
    document.getElementById('faqList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });

    // Copy buttons
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
    });

    // Contact form
    document.getElementById('contactForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const topic = document.getElementById('contactTopic').value;
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || phone.length < 7 || !isValidEmail(email) || message.length < 5) {
        showToast('Please complete all required contact fields properly.', true);
        return;
      }

      const code = generatePassCode();
      state.inquiries.unshift({
        id: code,
        name,
        phone,
        email,
        topic,
        message,
        date: new Date().toLocaleString(),
      });
      state.inquiries = state.inquiries.slice(0, 5);
      saveState();
      renderRecentInquiries();
      e.target.reset();
      showPassConfirmation(code, name, phone, email, topic, message);
    });

    document.getElementById('sendViaMailAppBtn')?.addEventListener('click', () => {
      const name = document.getElementById('contactName').value.trim() || 'Prospective Member';
      const phone = document.getElementById('contactPhone').value.trim() || 'Not provided';
      const email = document.getElementById('contactEmail').value.trim() || 'Not provided';
      const topic = document.getElementById('contactTopic').value;
      const message = document.getElementById('contactMessage').value.trim() || 'I would like more information about memberships.';

      const subject = `${topic} - ${name}`;
      const body = `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`;
      window.location.href = `mailto:${GYM_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    // Newsletter form
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      const status = document.getElementById('newsletterStatus');
      const email = input.value.trim();

      if (!isValidEmail(email)) {
        showToast('Please enter a valid email address.', true);
        return;
      }

      state.newsletterEmail = email;
      saveState();
      if (status) status.textContent = `Subscribed: ${email}`;
      input.value = '';
      showToast('Subscribed to weekly workout templates!');
    });

    // Member Auth / Account button
    document.getElementById('headerAuthBtn')?.addEventListener('click', () => {
      if (state.currentUser) {
        openAccountModal();
      } else {
        openAuthModal({ defaultTab: 'login' });
      }
    });

    // Close modal controls
    document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
    modalBackdrop?.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeBookingsDrawer();
        mainNav?.classList.remove('is-open');
        menuToggleBtn?.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initScheduleQueryParams() {
    const select = document.getElementById('scheduleCategorySelect');
    if (!select) return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat && ['strength', 'hiit', 'combat', 'recovery'].includes(cat)) {
      currentScheduleCategory = cat;
      select.value = cat;
    }
  }

  function init() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const newsletterStatus = document.getElementById('newsletterStatus');
    if (newsletterStatus && state.newsletterEmail) {
      newsletterStatus.textContent = `Subscribed: ${state.newsletterEmail}`;
    }

    highlightActiveNav();
    initMobileNavActions();
    updateAuthHeader();
    window.addEventListener('resize', updateAuthHeader);
    initScheduleQueryParams();
    renderPrograms();
    renderDayTabs();
    renderSchedule();
    renderTrainers();
    renderPlans();
    renderActiveMembershipBanner();
    renderTestimonial();
    renderFaqs();
    renderRecentInquiries();
    applyContactPrefill();
    updateBookingsBadge();
    runFitnessCalculation(false);
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
