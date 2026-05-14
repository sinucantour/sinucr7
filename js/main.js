/**
 * ============================================================================
 * SINUCAN - LÓGICA PRINCIPAL DEL SITIO
 * ============================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();        // Manejo de navegación y scroll
  initSlider();        // Slider informativo del Hero
  initTabs();          // Sistema de pestañas de servicios
  // initDynamicGallery(); // DESACTIVADO - Usar gallery-simple.js en su lugar
  initContactForm();   // Validación y envío de formulario a WhatsApp
  initScrollReveal();  // Animaciones de aparición al hacer scroll
  initSmoothScroll();  // Scroll suave para enlaces internos
  initCart();          // Sistema de carrito de compras
  initBackToTop();     // Botón para volver arriba
  initTips();          // Interacción de la sección de tips
  initRecommender();   // Recomendador de planes
});

function initTips() {
  // Initialization for tips if needed
}

function toggleTip(btn) {
  const card = btn.closest('.tip-card');
  if (!card) return;
  card.classList.toggle('expanded');
  const icon = card.classList.contains('expanded') ? 'up' : 'down';
  const label = card.classList.contains('expanded') ? 'Leer menos' : 'Leer más';
  btn.innerHTML = `${label} <i class="fas fa-chevron-${icon}"></i>`;
}

function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  if (!item) return;
  const answer = item.querySelector('.faq-answer');
  const isOpen = btn.classList.contains('active');
  // Close all
  document.querySelectorAll('.faq-question.active').forEach(q => {
    q.classList.remove('active');
    const qItem = q.closest('.faq-item');
    if (qItem) {
        const qAnswer = qItem.querySelector('.faq-answer');
        if (qAnswer) qAnswer.classList.remove('open');
    }
  });
  if (!isOpen) {
    btn.classList.add('active');
    if (answer) answer.classList.add('open');
  }
}

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  });

  if (toggle) {
    toggle.addEventListener('click', () => {
      if (menu) menu.classList.toggle('active');
      toggle.classList.toggle('active');
    });
  }

  links.forEach(link => {
    link.addEventListener('click', () => {
      if (menu) menu.classList.remove('active');
      if (toggle) toggle.classList.remove('active');
    });
  });
}

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

function initSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const contents = document.querySelectorAll('.hero-slide-content');
  const prevBtn = document.querySelector('.hero-nav.prev');
  const nextBtn = document.querySelector('.hero-nav.next');
  
  if (!slides.length) return;
  
  let currentSlide = 0;
  let interval;

  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
    if (contents[currentSlide]) contents[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    if (contents[currentSlide]) contents[currentSlide].classList.add('active');
  }

  function startAutoplay() {
    interval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  function resetAutoplay() {
    clearInterval(interval);
    startAutoplay();
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goToSlide(i); resetAutoplay(); });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoplay(); });

  startAutoplay();
}

function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const targetEl = document.getElementById(target);
      if (targetEl) targetEl.classList.add('active');
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#ff4444';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (!valid) return;

    let msg = `¡Hola Sinucan! 🐾\n\n`;
    msg += `*Nombre:* ${data.name}\n`;
    msg += `*Teléfono:* ${data.phone}\n`;
    msg += `*Dirección:* ${data.address}\n`;
    msg += `*Raza:* ${data.breed}\n`;
    msg += `*Edad:* ${data.age}\n`;
    msg += `*Servicio:* ${data.service || 'No especificado'}\n\n`;
    
    if (data.condition) {
      msg += `*Enfermedades/Condiciones:* ${data.condition}\n\n`;
    }
    
    if (data.message) {
      msg += `*Mensaje Adicional:* ${data.message}`;
    }

    const waURL = `https://wa.me/573045635985?text=${encodeURIComponent(msg)}`;
    
    window.open(waURL, '_blank');

    form.reset();
    const successFeedback = document.querySelector('.form-success');
    if (successFeedback) {
        successFeedback.classList.add('show');
        setTimeout(() => {
            successFeedback.classList.remove('show');
        }, 4000);
    }
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetStr = this.getAttribute('href');
      if (targetStr && targetStr.startsWith('#')) {
          const target = document.querySelector(targetStr);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    if (isNaN(target)) return;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target + '+';
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current) + '+';
      }
    }, 16);
  });
}

const statsSection = document.querySelector('.hero-stat-bar');
if (statsSection) {
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
      obs.disconnect();
    }
  }, { threshold: 0.1 });
  obs.observe(statsSection);
}

let cart = [];

function updateCartUI() {
  const cartBtn = document.getElementById('cartBtn');
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCount) cartCount.textContent = totalItems;
  
  if (cartBtn) {
    if (totalItems > 0) {
      cartBtn.style.display = 'flex';
    } else {
      cartBtn.style.display = 'none';
      const sidebar = document.getElementById('cartSidebar');
      const overlay = document.getElementById('cartOverlay');
      if (sidebar) sidebar.classList.remove('active');
      if (overlay) overlay.classList.remove('active');
    }
  }
  
  if (cartItems) {
    cartItems.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
      cartItems.innerHTML = '<p style="text-align:center;color:var(--text-muted);margin-top:20px;">Tu carrito está vacío.</p>';
    } else {
      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartItems.innerHTML += `
          <div class="cart-item">
            <div class="cart-item-info">
              <h4>${item.name}</h4>
              <p>$${item.price.toLocaleString('es-CO')} x ${item.quantity}</p>
            </div>
            <div class="cart-item-actions">
              <div class="quantity-controls">
                <button class="qty-btn" onclick="updateQuantity('${item.name}', -1)"><i class="fas fa-minus"></i></button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity('${item.name}', 1)"><i class="fas fa-plus"></i></button>
              </div>
              <span style="font-weight:600; margin-left: 10px;">$${itemTotal.toLocaleString('es-CO')}</span>
              <button class="remove-btn" onclick="removeFromCart('${item.name}')"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        `;
      });
    }
    if (cartTotal) cartTotal.textContent = total.toLocaleString('es-CO');
  }
}

window.updateProductQty = function(btn, change) {
  const card = btn.closest('.product-card');
  const input = card.querySelector('.qty-input-local');
  const price = parseInt(card.querySelector('.product-price').dataset.price);
  const subtotalSpan = card.querySelector('.product-subtotal span');
  
  let current = parseInt(input.value);
  current += change;
  if (current < 1) current = 1;
  input.value = current;
  
  if (subtotalSpan) {
    const total = current * price;
    subtotalSpan.textContent = '$' + total.toLocaleString('es-CO');
  }
}

window.addWithQty = function(btn, name, price) {
  const card = btn.closest('.product-card');
  const input = card.querySelector('.qty-input-local');
  const subtotalSpan = card.querySelector('.product-subtotal span');
  const qty = parseInt(input.value);
  addToCart(name, price, qty);
  
  input.value = 1;
  if (subtotalSpan) {
    subtotalSpan.textContent = '$' + price.toLocaleString('es-CO');
  }
}

window.addToCart = function(name, price, qty = 1) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ name, price, quantity: qty });
  }
  updateCartUI();
  
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  if (sidebar) sidebar.classList.add('active');
  if (overlay) overlay.classList.add('active');
}

window.removeFromCart = function(name) {
  cart = cart.filter(item => item.name !== name);
  updateCartUI();
}

window.updateQuantity = function(name, change) {
  const item = cart.find(item => item.name === name);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(name);
    } else {
      updateCartUI();
    }
  }
}

function initCart() {
  const cartBtn = document.getElementById('cartBtn');
  const closeCart = document.getElementById('closeCart');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  const checkoutBtn = document.getElementById('checkoutBtn');
  
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      if (cartSidebar) cartSidebar.classList.add('active');
      if (cartOverlay) cartOverlay.classList.add('active');
    });
  }
  
  if (closeCart) {
    closeCart.addEventListener('click', () => {
      if (cartSidebar) cartSidebar.classList.remove('active');
      if (cartOverlay) cartOverlay.classList.remove('active');
    });
  }
  
  if (cartOverlay) {
    cartOverlay.addEventListener('click', () => {
      if (cartSidebar) cartSidebar.classList.remove('active');
      if (cartOverlay) cartOverlay.classList.remove('active');
    });
  }
  
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      
      let msg = '¡Hola Sinucan! 🐾\nMe gustaría hacer el siguiente pedido:\n\n';
      let total = 0;
      
      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        msg += `🔸 ${item.quantity}x ${item.name} ($${itemTotal.toLocaleString('es-CO')})\n`;
      });
      
      msg += `\n*Total a pagar: $${total.toLocaleString('es-CO')}*`;
      
      const waURL = `https://wa.me/573045635985?text=${encodeURIComponent(msg)}`;
      window.open(waURL, '_blank');
    });
  }
  
  updateCartUI();
}

const gCarTimers = {};
const gCarData = [[], [], []];
const gCarIndices = [0, 0, 0];

function initDynamicGallery() {
  if (typeof galleryData === 'undefined') return;

  const imageExts = ['.jpg', '.jpeg', '.png', '.webp'];
  const allSlides = [];

  Object.keys(galleryData).forEach(dogName => {
    let files = galleryData[dogName];
    if (!Array.isArray(files)) files = [files];
    files.filter(f => {
      if (typeof f !== 'string' || !f.trim()) return false;
      const ext = f.toLowerCase().slice(f.lastIndexOf('.'));
      return imageExts.includes(ext);
    }).forEach(file => allSlides.push({ dogName, file }));
  });

  if (allSlides.length === 0) return;

  for (let i = 0; i < allSlides.length; i++) {
    gCarData[0].push(allSlides[i]);
  }

  for (let c = 0; c < 1; c++) {
    const slidesEl = document.getElementById(`gcar-slides-${c}`);
    if (!slidesEl) continue;

    let html = '';
    gCarData[c].forEach((slide, i) => {
      const loading = i < 2 ? 'eager' : 'lazy';
      const dogName = slide.dogName;
      // Siempre usar .webp ya que todas las imágenes están convertidas
      const filename = slide.file.replace(/\.[^.]+$/, '');
      // Encodeamos la URL para caracteres especiales
      const encodedPath = encodeURI(`img/${dogName}/${filename}.webp`);
      html += `<div class="gcar-slide${i === 0 ? ' active' : ''}">
        <picture>
          <source srcset="${encodedPath}" type="image/webp">
          <img src="${encodedPath}" alt="${dogName}" loading="${loading}" decoding="async">
        </picture>
      </div>`;
    });
    slidesEl.innerHTML = html;

    updateGCarUI(c);
    startGCarTimer(c);
    startGCarProgress(c);
  }
}

const walkTips = [
  "El paseo diario reduce el estrés y la ansiedad en tu perro, evitando conductas destructivas en casa.",
  "Socializar con otros perros durante las caminatas mejora el equilibrio emocional de tu mascota.",
  "Caminar mantiene las articulaciones sanas y ayuda a controlar el peso ideal de tu peludo.",
  "La exploración olfativa durante el paseo es vital para la salud mental y cognitiva canina.",
  "Un perro ejercitado es un perro feliz; el movimiento estimula la liberación de endorfinas.",
  "Los paseos regulares ayudan a mantener un corazón fuerte y un sistema inmunológico sano."
];

function updateGCarUI(c) {
  const slide = gCarData[c][gCarIndices[c]];
  if (!slide) return;
  const nameEl = document.getElementById(`gcar-name-${c}`);
  const textEl = document.getElementById(`gcar-text-${c}`);
  const counterEl = document.getElementById(`gcar-counter-${c}`);
  
  if (nameEl) {
    nameEl.style.opacity = '0';
    setTimeout(() => {
      nameEl.textContent = slide.dogName;
      nameEl.style.opacity = '1';
    }, 400);
  }
  
  if (textEl) {
    textEl.style.opacity = '0';
    setTimeout(() => {
      const tipIndex = gCarIndices[c] % walkTips.length;
      textEl.textContent = walkTips[tipIndex];
      textEl.style.opacity = '1';
    }, 400);
  }
  
  if (counterEl) {
    counterEl.textContent = `${gCarIndices[c] + 1} / ${gCarData[c].length}`;
  }
}

window.moveGCarousel = function(c, step) {
  const slides = document.querySelectorAll(`#gcar-slides-${c} .gcar-slide`);
  if (!slides.length) return;
  slides[gCarIndices[c]].classList.remove('active');
  gCarIndices[c] = (gCarIndices[c] + step + slides.length) % slides.length;
  slides[gCarIndices[c]].classList.add('active');
  updateGCarUI(c);
  startGCarTimer(c);
  resetGCarProgress(c);
};

function startGCarTimer(c) {
  if (gCarTimers[c]) clearInterval(gCarTimers[c]);
  gCarTimers[c] = setInterval(() => window.moveGCarousel(c, 1), 3000);
}

function startGCarProgress(c) {
  const bar = document.getElementById(`gcar-bar-${c}`);
  if (!bar) return;
  bar.style.transition = 'none';
  bar.style.width = '0%';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    bar.style.transition = 'width 3s linear';
    bar.style.width = '100%';
  }));
}

function resetGCarProgress(c) {
  const bar = document.getElementById(`gcar-bar-${c}`);
  if (!bar) return;
  bar.style.transition = 'none';
  bar.style.width = '0%';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    bar.style.transition = 'width 3s linear';
    bar.style.width = '100%';
  }));
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initRecommender() {
  const radios = document.querySelectorAll('input[name="energy"], input[name="alone"], input[name="behavior"]');
  radios.forEach(radio => {
    radio.addEventListener('change', handleRecommender);
  });
}

function handleRecommender(e) {
  const energy = document.querySelector('input[name="energy"]:checked')?.value;
  const alone = document.querySelector('input[name="alone"]:checked')?.value;
  const behavior = document.querySelector('input[name="behavior"]:checked')?.value;

  if (e.target.name === 'energy') {
    const s1 = document.getElementById('step-1');
    const s2 = document.getElementById('step-2');
    if (s1) s1.style.display = 'none';
    if (s2) s2.style.display = 'block';
  } else if (e.target.name === 'alone') {
    const s2 = document.getElementById('step-2');
    const s3 = document.getElementById('step-3');
    if (s2) s2.style.display = 'none';
    if (s3) s3.style.display = 'block';
  }

  if (energy && alone && behavior) {
    const resultDiv = document.getElementById('rec-result');
    const planName = document.getElementById('rec-plan-name');
    const planDesc = document.getElementById('rec-plan-desc');
    let recommended = '', desc = '';
    if (energy === 'high') {
      if (behavior === 'yes' || alone === 'yes') { recommended = 'Doble Premium (1 hora x 2)'; desc = 'Tu perro tiene mucha energía y necesita liberarla para mejorar su comportamiento.'; }
      else { recommended = 'Plan Premium (1 hora)'; desc = 'Ideal para razas muy activas que necesitan correr diariamente.'; }
    } else if (energy === 'medium') {
      if (alone === 'yes') { recommended = 'Doble Estándar (45 min x 2)'; desc = 'Para que no se aburra tanto tiempo solo.'; }
      else { recommended = 'Plan Estándar (45 min)'; desc = 'El equilibrio perfecto.'; }
    } else { recommended = 'Plan Básico (30 min)'; desc = 'Un paseo corto es suficiente.'; }
    if (planName) planName.textContent = recommended;
    if (planDesc) planDesc.textContent = desc;
    const s3 = document.getElementById('step-3');
    if (s3) s3.style.display = 'none';
    if (resultDiv) resultDiv.style.display = 'block';
  }
}

window.resetRecommender = function() {
  document.querySelectorAll('.recommender-options input').forEach(r => r.checked = false);
  const s1 = document.getElementById('step-1');
  const s2 = document.getElementById('step-2');
  const s3 = document.getElementById('step-3');
  const res = document.getElementById('rec-result');
  if (s1) s1.style.display = 'block';
  if (s2) s2.style.display = 'none';
  if (s3) s3.style.display = 'none';
  if (res) res.style.display = 'none';
}

window.calculateDogAge = function() {
  const yearsVal = document.getElementById('dog-years')?.value;
  const size = document.getElementById('dog-size')?.value;
  if (!yearsVal || !size) return;
  const years = parseInt(yearsVal);
  const resultDiv = document.getElementById('calc-result');
  const humanYearsSpan = document.getElementById('human-years');
  const msgP = document.getElementById('age-msg');
  if (isNaN(years) || years < 0) return;
  let humanAge = 0, msg = '';
  if (years === 0) { humanAge = 0; msg = '¡Es un cachorrito!'; }
  else if (years === 1) { humanAge = 15; msg = 'Adolescencia temprana.'; }
  else if (years === 2) { humanAge = 24; msg = 'Adulto joven.'; }
  else {
    let factor = size === 'large' ? 6 : (size === 'medium' ? 5 : 4);
    humanAge = 24 + ((years - 2) * factor);
    msg = humanAge < 40 ? '¡En la flor de la vida!' : (humanAge < 60 ? 'Maduro y sabio.' : 'Senior consentido.');
  }
  if (humanYearsSpan) humanYearsSpan.innerText = humanAge;
  if (msgP) msgP.innerText = msg;
  if (resultDiv) resultDiv.style.display = 'block';
}

function updateWalkStatus() {
  const now = new Date();
  const hour = now.getHours();
  let status = '', icon = '';
  if (hour >= 6 && hour < 10) { status = '¡Momento Perfecto!'; icon = '☀️'; }
  else if (hour >= 10 && hour < 16) { status = '¡Mucho Calor!'; icon = '🔥'; }
  else if (hour >= 16 && hour < 19) { status = '¡Hora Ideal!'; icon = '🌅'; }
  else { status = '¡Paseo Nocturno!'; icon = '🌙'; }
  const walkBox = document.getElementById('walk-status-box');
  if (walkBox) walkBox.innerHTML = '<span>' + icon + '</span> ' + status;
}

document.addEventListener('DOMContentLoaded', updateWalkStatus);
