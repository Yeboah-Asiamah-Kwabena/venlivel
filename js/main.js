/* ===== VEN LIVEL — Main JavaScript ===== */

// WhatsApp number (international format, no + or spaces)
const WHATSAPP_NUMBER = '2348012345678'; // <-- Replace with your actual number

// Helper: build WhatsApp link with pre-filled message
function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Attach WhatsApp links to all elements with data-wa attribute
document.querySelectorAll('[data-wa]').forEach(el => {
  const msg = el.getAttribute('data-wa') || 'Hello VEN LIVEL, I would like to make an enquiry.';
  el.addEventListener('click', e => {
    if (el.tagName === 'A') {
      el.setAttribute('href', waLink(msg));
      el.setAttribute('target', '_blank');
    } else {
      e.preventDefault();
      window.open(waLink(msg), '_blank');
    }
  });
});

// Mobile navigation toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = hamburger.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });
  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const icon = hamburger.querySelector('i');
      if (icon) {
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
      }
    });
  });
}

// Scroll reveal animation
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
}

// ===== Products page: filtering + search =====
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card[data-category]');
const searchInput = document.getElementById('productSearch');

function applyFilters() {
  const activeBtn = document.querySelector('.filter-btn.active');
  const activeCat = activeBtn ? activeBtn.dataset.filter : 'all';
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

  productCards.forEach(card => {
    const cat = card.dataset.category;
    const text = card.textContent.toLowerCase();
    const matchesCat = activeCat === 'all' || cat === activeCat;
    const matchesSearch = !query || text.includes(query);
    card.style.display = (matchesCat && matchesSearch) ? '' : 'none';
  });
}

if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });
}
if (searchInput) {
  searchInput.addEventListener('input', applyFilters);
}

// ===== Custom Order form (demo) =====
const customForm = document.getElementById('customOrderForm');
if (customForm) {
  customForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = customForm.querySelector('#coName').value.trim();
    const phone = customForm.querySelector('#coPhone').value.trim();
    const type = customForm.querySelector('#coType').value;
    const details = customForm.querySelector('#coDetails').value.trim();

    if (!name || !phone || !details) {
      alert('Please fill in your name, phone number, and requirements.');
      return;
    }

    const message = `Hello VEN LIVEL, I would like to request a custom order.%0A%0AName: ${name}%0APhone: ${phone}%0AProduct type: ${type}%0ARequirements: ${details}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    customForm.reset();
  });
}

// ===== Business enquiry form (demo) =====
const bizForm = document.getElementById('businessForm');
if (bizForm) {
  bizForm.addEventListener('submit', e => {
    e.preventDefault();
    const company = bizForm.querySelector('#bizCompany').value.trim();
    const contact = bizForm.querySelector('#bizContact').value.trim();
    const email = bizForm.querySelector('#bizEmail').value.trim();
    const interest = bizForm.querySelector('#bizInterest').value;
    const message = bizForm.querySelector('#bizMessage').value.trim();

    if (!company || !contact || !email || !message) {
      alert('Please fill in all required fields.');
      return;
    }
    if (!email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    alert(`Thank you, ${contact}. Your wholesale enquiry from ${company} has been received. Our business team will contact you within 24 hours.`);
    bizForm.reset();
  });
}

// ===== Contact form (demo) =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = contactForm.querySelector('#cName').value.trim();
    const email = contactForm.querySelector('#cEmail').value.trim();
    const message = contactForm.querySelector('#cMessage').value.trim();

    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }
    if (!email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    alert(`Thank you, ${name}! Your message has been received. We will reply shortly.`);
    contactForm.reset();
  });
}

// ===== "Order via WhatsApp" buttons on product cards =====
// Handled via data-wa attributes in HTML

// ===== Auto-update year in footer =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();