/* ============================================
   StudyHub Nepal — Main JavaScript
   Handles: theme, nav, search, form, stats
   ============================================ */

'use strict';

/* --- Study Notes Data --- */
const studyNotes = [
  {
    id: 1,
    title: 'SEE Mathematics Complete Guide',
    description: 'Comprehensive notes covering algebra, geometry, trigonometry, and statistics for SEE examination preparation.',
    subject: 'Mathematics',
    level: 'see',
    levelLabel: 'SEE',
    icon: 'fas fa-square-root-alt',
    color: '#003893',
    pages: 156,
    downloads: '2.4k',
    rating: 4.8
  },
  {
    id: 2,
    title: 'Physics — Mechanics & Thermodynamics',
    description: 'Detailed +2 Science physics notes with solved numerical problems and conceptual explanations.',
    subject: 'Physics',
    level: 'plus2',
    levelLabel: '+2',
    icon: 'fas fa-atom',
    color: '#c8102e',
    pages: 210,
    downloads: '3.1k',
    rating: 4.9
  },
  {
    id: 3,
    title: 'Organic Chemistry Fundamentals',
    description: 'Complete organic chemistry notes including reaction mechanisms, nomenclature, and past paper solutions.',
    subject: 'Chemistry',
    level: 'plus2',
    levelLabel: '+2',
    icon: 'fas fa-flask',
    color: '#2e7d32',
    pages: 185,
    downloads: '2.8k',
    rating: 4.7
  },
  {
    id: 4,
    title: 'BBA First Year — Business Economics',
    description: 'Tribhuvan University BBA notes covering micro and macro economics with case studies.',
    subject: 'Economics',
    level: 'bachelor',
    levelLabel: 'Bachelor',
    icon: 'fas fa-chart-line',
    color: '#f4a623',
    pages: 120,
    downloads: '1.5k',
    rating: 4.6
  },
  {
    id: 5,
    title: 'IOE Entrance — Engineering Mathematics',
    description: 'Practice problems and theory for IOE entrance exam covering calculus, vectors, and complex numbers.',
    subject: 'Mathematics',
    level: 'entrance',
    levelLabel: 'Entrance',
    icon: 'fas fa-calculator',
    color: '#6a1b9a',
    pages: 240,
    downloads: '4.2k',
    rating: 4.9
  },
  {
    id: 6,
    title: 'SEE Social Studies — Nepal History',
    description: 'Complete history of Nepal from ancient Kirat period to modern democratic era with timeline charts.',
    subject: 'Social Studies',
    level: 'see',
    levelLabel: 'SEE',
    icon: 'fas fa-landmark',
    color: '#1565c0',
    pages: 98,
    downloads: '1.9k',
    rating: 4.5
  },
  {
    id: 7,
    title: 'English Grammar & Composition',
    description: 'Grammar rules, essay writing techniques, and letter formats for SEE and +2 level examinations.',
    subject: 'English',
    level: 'see',
    levelLabel: 'SEE',
    icon: 'fas fa-language',
    color: '#00838f',
    pages: 145,
    downloads: '2.2k',
    rating: 4.7
  },
  {
    id: 8,
    title: 'CMAT Preparation Guide',
    description: 'Complete CMAT study material with verbal ability, quantitative analysis, and logical reasoning sections.',
    subject: 'Management',
    level: 'entrance',
    levelLabel: 'Entrance',
    icon: 'fas fa-briefcase',
    color: '#d84315',
    pages: 175,
    downloads: '1.8k',
    rating: 4.6
  },
  {
    id: 9,
    title: 'BSc CSIT — Data Structures & Algorithms',
    description: 'University-level notes on arrays, linked lists, trees, graphs, and sorting algorithms with code examples.',
    subject: 'Computer Science',
    level: 'bachelor',
    levelLabel: 'Bachelor',
    icon: 'fas fa-code',
    color: '#4527a0',
    pages: 198,
    downloads: '2.6k',
    rating: 4.8
  }
];

/* --- DOM Ready --- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initMobileMenu();
  initSearch();
  initNotesGrid();
  initStatsCounter();
  initContactForm();
});

/* ============================================
   THEME TOGGLE (Dark / Light Mode)
   ============================================ */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('studyhub-theme') || 'light';

  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('studyhub-theme', next);
      updateThemeIcon(next);
    });
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  const icon = themeToggle.querySelector('i');
  if (theme === 'dark') {
    icon.className = 'fas fa-sun';
    themeToggle.setAttribute('aria-label', 'Switch to light mode');
  } else {
    icon.className = 'fas fa-moon';
    themeToggle.setAttribute('aria-label', 'Switch to dark mode');
  }
}

/* ============================================
   NAVBAR SCROLL EFFECT
   ============================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

/* ============================================
   MOBILE HAMBURGER MENU
   ============================================ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
    hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ============================================
   SEARCH & FILTER FUNCTIONALITY
   ============================================ */
let activeFilter = 'all';
let searchQuery = '';

function initSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const filterChips = document.querySelectorAll('.filter-chip');

  if (!searchInput) return;

  // Search on button click
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      searchQuery = searchInput.value.trim().toLowerCase();
      renderNotes();
    });
  }

  // Search on Enter key
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      searchQuery = searchInput.value.trim().toLowerCase();
      renderNotes();
    }
  });

  // Live search with debounce
  let debounceTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = searchInput.value.trim().toLowerCase();
      renderNotes();
    }, 300);
  });

  // Filter chips
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.filter;
      renderNotes();
    });
  });
}

/* ============================================
   NOTES GRID RENDERING
   ============================================ */
function initNotesGrid() {
  renderNotes();
}

function getFilteredNotes() {
  return studyNotes.filter(note => {
    const matchesFilter = activeFilter === 'all' || note.level === activeFilter;
    const matchesSearch = !searchQuery ||
      note.title.toLowerCase().includes(searchQuery) ||
      note.description.toLowerCase().includes(searchQuery) ||
      note.subject.toLowerCase().includes(searchQuery) ||
      note.levelLabel.toLowerCase().includes(searchQuery);
    return matchesFilter && matchesSearch;
  });
}

function renderNotes() {
  const grid = document.getElementById('notesGrid');
  const noResults = document.getElementById('noResults');
  const resultsInfo = document.getElementById('searchResultsInfo');

  if (!grid) return;

  const filtered = getFilteredNotes();

  if (resultsInfo) {
    if (searchQuery || activeFilter !== 'all') {
      resultsInfo.textContent = `Showing ${filtered.length} of ${studyNotes.length} notes`;
    } else {
      resultsInfo.textContent = '';
    }
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (noResults) noResults.classList.remove('hidden');
    return;
  }

  if (noResults) noResults.classList.add('hidden');

  grid.innerHTML = filtered.map((note, index) => `
    <article class="note-card" style="animation-delay: ${index * 0.08}s">
      <div class="note-card-header">
        <div class="note-icon" style="background: ${note.color}">
          <i class="${note.icon}"></i>
        </div>
        <span class="note-level level-${note.level}">${note.levelLabel}</span>
      </div>
      <div class="note-card-body">
        <h3>${note.title}</h3>
        <p>${note.description}</p>
        <div class="note-meta">
          <span><i class="fas fa-file"></i> ${note.pages} pages</span>
          <span><i class="fas fa-download"></i> ${note.downloads}</span>
          <span><i class="fas fa-star"></i> ${note.rating}</span>
        </div>
      </div>
      <div class="note-card-footer">
        <span class="note-subject"><i class="fas fa-book"></i> ${note.subject}</span>
        <a href="#" class="btn-read" onclick="event.preventDefault()">
          Read More <i class="fas fa-arrow-right"></i>
        </a>
      </div>
    </article>
  `).join('');
}

/* ============================================
   STATISTICS COUNTER ANIMATION
   ============================================ */
function initStatsCounter() {
  const statCards = document.querySelectorAll('.stat-card');
  if (statCards.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statCards.forEach(card => observer.observe(card));
}

function animateCounter(card) {
  const target = parseInt(card.dataset.target, 10);
  const numberEl = card.querySelector('.stat-number');
  if (!numberEl || isNaN(target)) return;

  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    numberEl.textContent = formatNumber(current);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      numberEl.textContent = formatNumber(target) + '+';
    }
  }

  requestAnimationFrame(update);
}

function formatNumber(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(num >= 10000 ? 0 : 1) + 'k';
  }
  return num.toLocaleString();
}

/* ============================================
   CONTACT FORM VALIDATION
   ============================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    fullName: {
      element: document.getElementById('fullName'),
      error: document.getElementById('fullNameError'),
      validate: (value) => {
        if (!value.trim()) return 'Full name is required.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters.';
        if (!/^[a-zA-Z\s.'-]+$/.test(value.trim())) return 'Name contains invalid characters.';
        return '';
      }
    },
    email: {
      element: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (value) => {
        if (!value.trim()) return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Please enter a valid email address.';
        return '';
      }
    },
    phone: {
      element: document.getElementById('phone'),
      error: document.getElementById('phoneError'),
      validate: (value) => {
        if (!value.trim()) return '';
        if (!/^(\+977)?[\s-]?[98]\d{8,9}$/.test(value.replace(/\s/g, ''))) {
          return 'Please enter a valid Nepali phone number.';
        }
        return '';
      }
    },
    subject: {
      element: document.getElementById('subject'),
      error: document.getElementById('subjectError'),
      validate: (value) => {
        if (!value) return 'Please select a subject.';
        return '';
      }
    },
    message: {
      element: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (value) => {
        if (!value.trim()) return 'Message is required.';
        if (value.trim().length < 10) return 'Message must be at least 10 characters.';
        if (value.trim().length > 1000) return 'Message must not exceed 1000 characters.';
        return '';
      }
    }
  };

  // Real-time validation on blur
  Object.values(fields).forEach(field => {
    if (!field.element) return;

    field.element.addEventListener('blur', () => {
      validateField(field);
    });

    field.element.addEventListener('input', () => {
      if (field.element.classList.contains('error')) {
        validateField(field);
      }
    });
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    Object.values(fields).forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    if (isValid) {
      showFormSuccess(form);
    }
  });
}

function validateField(field) {
  if (!field.element || !field.error) return true;

  const error = field.validate(field.element.value);
  field.error.textContent = error;

  if (error) {
    field.element.classList.add('error');
    return false;
  }

  field.element.classList.remove('error');
  return true;
}

function showFormSuccess(form) {
  const successEl = document.getElementById('formSuccess');
  form.classList.add('hidden');

  if (successEl) {
    successEl.classList.remove('hidden');
    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
