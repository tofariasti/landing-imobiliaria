/**
 * ImobiMax Landing Page
 * JavaScript principal - Animações, Interações e WhatsApp
 */

// ===========================
// INIT AOS (Animate On Scroll)
// ===========================
AOS.init({
  duration: 800,
  offset: 100,
  once: true,
  easing: 'ease-out-cubic'
});

// ===========================
// MOBILE MENU TOGGLE
// ===========================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Change icon
    const icon = navToggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });

  // Close menu when clicking on links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = navToggle.querySelector('i');
      if (icon) {
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
      }
    });
  });
}

// ===========================
// HEADER SCROLL EFFECT
// ===========================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
  }
});

// ===========================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Only prevent default for internal anchors
    if (href && href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      const headerHeight = header.offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===========================
// ANIMATED COUNTERS
// ===========================
const counters = document.querySelectorAll('[data-count]');
const animatedCounters = new Set();

const animateCounter = (element) => {
  if (animatedCounters.has(element)) return;
  
  const target = parseInt(element.getAttribute('data-count'));
  const duration = 2000; // 2 seconds
  const increment = target / (duration / 16); // 60 FPS
  let current = 0;

  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
      animatedCounters.add(element);
    }
  };

  updateCounter();
};

// Intersection Observer for counters
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => {
  counterObserver.observe(counter);
});

// ===========================
// WHATSAPP INTEGRATION
// ===========================
const whatsappNumber = '5551989030405';

// Function to format WhatsApp message
function formatWhatsAppMessage(data) {
  let message = 'Olá! Vi o site da ImobiMax e tenho interesse.\n\n';
  
  if (data.name) message += `Nome: ${data.name}\n`;
  if (data.phone) message += `Telefone: ${data.phone}\n`;
  if (data.email) message += `Email: ${data.email}\n`;
  if (data.interesse) message += `Interesse: ${data.interesse}\n`;
  if (data.tipo) message += `Tipo de imóvel: ${data.tipo}\n`;
  if (data.regiao) message += `Região: ${data.regiao}\n`;
  if (data.faixa) message += `Faixa de preço: ${data.faixa}\n`;
  if (data.mensagem) message += `\nMensagem: ${data.mensagem}`;
  
  return encodeURIComponent(message);
}

// Contact Form Handler
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('name').value,
      phone: document.getElementById('phone').value,
      email: document.getElementById('email').value,
      interesse: document.getElementById('interesse').value,
      tipo: document.getElementById('tipo').value,
      regiao: document.getElementById('regiao').value,
      faixa: document.getElementById('faixa').value,
      mensagem: document.getElementById('mensagem').value
    };
    
    const message = formatWhatsAppMessage(formData);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    // Show success message
    showNotification('Abrindo WhatsApp...', 'success');
    
    // Reset form after 1 second
    setTimeout(() => {
      contactForm.reset();
    }, 1000);
  });
}

// Property card WhatsApp buttons
const propertyButtons = document.querySelectorAll('[data-imovel]');

propertyButtons.forEach(button => {
  button.addEventListener('click', function(e) {
    e.preventDefault();
    
    const propertyName = this.getAttribute('data-imovel');
    const message = encodeURIComponent(
      `Olá! Vi o site da ImobiMax e tenho interesse no imóvel:\n\n${propertyName}\n\nGostaria de mais informações.`
    );
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
  });
});

// ===========================
// NOTIFICATION SYSTEM
// ===========================
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.textContent = message;
  
  notification.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 25px;
    padding: 15px 25px;
    background: ${type === 'success' ? '#10B981' : '#3B82F6'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    font-weight: 600;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Add notification animations to head
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ===========================
// PHONE MASK
// ===========================
const phoneInput = document.getElementById('phone');

if (phoneInput) {
  phoneInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 11) {
      value = value.slice(0, 11);
    }
    
    if (value.length > 6) {
      value = value.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
    } else if (value.length > 2) {
      value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    } else if (value.length > 0) {
      value = value.replace(/^(\d*)/, '($1');
    }
    
    e.target.value = value;
  });
}

// ===========================
// FORM VALIDATION FEEDBACK
// ===========================
const formInputs = document.querySelectorAll('input[required], select[required], textarea[required]');

formInputs.forEach(input => {
  input.addEventListener('blur', function() {
    if (this.value.trim() === '') {
      this.style.borderColor = '#EF4444';
    } else {
      this.style.borderColor = '#10B981';
    }
  });
  
  input.addEventListener('input', function() {
    if (this.value.trim() !== '') {
      this.style.borderColor = '#10B981';
    }
  });
});

// ===========================
// SCROLL TO TOP ON LOAD
// ===========================
window.addEventListener('load', () => {
  setTimeout(() => {
    window.scrollTo(0, 0);
  }, 50);
});

// ===========================
// LAZY LOADING IMAGES
// ===========================
if ('loading' in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.src = img.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
  document.body.appendChild(script);
}

// ===========================
// ACTIVE NAV LINK ON SCROLL
// ===========================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
    
    if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      navLink.classList.add('active');
    }
  });
});

// ===========================
// PREVENT FORM RESUBMISSION
// ===========================
if (window.history.replaceState) {
  window.history.replaceState(null, null, window.location.href);
}

// ===========================
// CONSOLE MESSAGE
// ===========================
console.log('%cImobiMax Landing Page', 'color: #1E40AF; font-size: 20px; font-weight: bold;');
console.log('%cDesenvolvido por Tiago O. de Farias', 'color: #F59E0B; font-size: 14px;');
console.log('%c🌐 https://tofariasti.github.io/', 'color: #10B981; font-size: 12px;');

// ===========================
// PERFORMANCE MONITORING
// ===========================
window.addEventListener('load', () => {
  if ('performance' in window) {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
  }
});

// ===========================
// ERROR HANDLING
// ===========================
window.addEventListener('error', (e) => {
  console.error('An error occurred:', e.message);
});

// ===========================
// ACCESSIBILITY: KEYBOARD NAVIGATION
// ===========================
document.addEventListener('keydown', (e) => {
  // Close mobile menu with ESC
  if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
    navMenu.classList.remove('active');
    const icon = navToggle.querySelector('i');
    if (icon) {
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-times');
    }
  }
});

// ===========================
// PRELOAD CRITICAL IMAGES
// ===========================
const criticalImages = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750'
];

criticalImages.forEach(src => {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.href = src + '?w=600&h=400&fit=crop';
  document.head.appendChild(link);
});

// ===========================
// SERVICE WORKER (OPTIONAL)
// ===========================
if ('serviceWorker' in navigator) {
  // Uncomment to enable service worker
  // window.addEventListener('load', () => {
  //   navigator.serviceWorker.register('/sw.js')
  //     .then(reg => console.log('Service Worker registered'))
  //     .catch(err => console.log('Service Worker registration failed'));
  // });
}
