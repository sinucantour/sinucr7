/**
 * ============================================================================
 * OPTIMIZACIONES DE RENDIMIENTO - SINUCAN
 * ============================================================================
 * Lazy load inteligente, throttling, y observadores de intersección
 */

// === THROTTLE FUNCTION ===
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// === LAZY LOAD PARA GALERÍAS Y IMÁGENES ===
function initLazyLoad() {
  // Configurar Intersection Observer para lazy loading
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          
          // Cargar imagen
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          
          // Cargar source (para picture)
          const sources = img.parentElement.querySelectorAll('source[data-srcset]');
          sources.forEach(source => {
            source.srcset = source.dataset.srcset;
            source.removeAttribute('data-srcset');
          });
          
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px' // Cargar 50px antes de que sea visible
    });
    
    // Observar todas las imágenes con lazy load
    document.querySelectorAll('img[data-src], source[data-srcset]').forEach(img => {
      imageObserver.observe(img);
    });
  }
}

// === SCROLL REVEAL OPTIMIZADO ===
function initScrollRevealOptimized() {
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -100px 0px'
    });
    
    document.querySelectorAll('.reveal').forEach(el => {
      revealObserver.observe(el);
    });
  }
}

// === SCROLL EVENT OPTIMIZADO CON THROTTLE ===
function initOptimizedScroll() {
  const navbar = document.querySelector('.navbar');
  const scrollHandler = throttle(() => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
    updateActiveLink();
  }, 150); // Ejecutar máximo cada 150ms
  
  window.addEventListener('scroll', scrollHandler, { passive: true });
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
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// === REQUEST IDLE CALLBACK PARA TAREAS NO CRÍTICAS ===
function scheduleNonCriticalTask(callback) {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(callback, { timeout: 2000 });
  } else {
    setTimeout(callback, 0);
  }
}

// === RESOURCE HINTS ===
function addResourceHints() {
  // Prefetch para secciones que probablemente visiten
  const prefetchLinks = [
    { rel: 'prefetch', href: 'css/styles.css' }
  ];
  
  prefetchLinks.forEach(hint => {
    const link = document.createElement('link');
    link.rel = hint.rel;
    link.href = hint.href;
    document.head.appendChild(link);
  });
}

// === INICIALIZACIÓN ===
document.addEventListener('DOMContentLoaded', () => {
  // Tareas críticas
  initOptimizedScroll();
  
  // Tareas que pueden esperar
  scheduleNonCriticalTask(() => {
    initLazyLoad();
    initScrollRevealOptimized();
    addResourceHints();
  });
});
