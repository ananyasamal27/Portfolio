// ========== SMOOTH SCROLLING ==========
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
    }
  });
});

// ========== ACTIVE NAVBAR ==========
window.addEventListener('scroll', () => {
  const fromTop = window.scrollY;
  document.querySelectorAll('.nav-link').forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section && section.offsetTop - 80 <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

// ========== MODAL ==========
window.openModal = function(el) {
  const modal = document.getElementById('certModal');
  const modalImg = document.getElementById('certModalImg');
  const caption = document.getElementById('certModalCaption');
  modal.style.display = "block";
  modalImg.src = el.src;
  caption.textContent = el.nextElementSibling?.innerText || el.alt;
}

window.closeModal = function(e) {
  if (e.target.classList.contains('cert-modal') || e.target.classList.contains('cert-close')) {
    document.getElementById('certModal').style.display = "none";
  }
}

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.project-card, .skill-box, .certificate-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
