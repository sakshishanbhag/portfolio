// ==========================================================================
// PORTFOLIO INTERACTIVE LOGIC
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initContactForm();
  initNeobrutalistJiggle();
  initSmoothScroll();
});

/**
 * Mobile navigation menu toggle
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navMenu.classList.toggle('open');
    menuToggle.classList.toggle('active');
  });

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
      navMenu.classList.remove('open');
      menuToggle.classList.remove('active');
    }
  });
}

/**
 * Handle contact form submission and success display
 */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (!contactForm || !formFeedback) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Collect values (for logging/demonstration)
    const formData = new FormData(contactForm);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message')
    };

    console.log('Sending message:', data);

    // Mock API submission animation
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending... ⏳';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Re-enable and reset form
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      contactForm.reset();

      // Show success feedback
      formFeedback.classList.remove('hidden');
      
      // Hide feedback after 5 seconds
      setTimeout(() => {
        formFeedback.classList.add('hidden');
      }, 5000);
    }, 1500);
  });
}

/**
 * Apply a random rotation to neobrutalist chips and badge stickers
 * to reinforce the zine / handmade scrapbook aesthetic.
 */
function initNeobrutalistJiggle() {
  // Random rotation for skill chips
  const chips = document.querySelectorAll('.skill-chip, .tech-tag');
  chips.forEach(chip => {
    const randomAngle = (Math.random() * 4 - 2).toFixed(1); // -2deg to 2deg
    chip.style.transform = `rotate(${randomAngle}deg)`;
    
    // Add hover transition override
    chip.addEventListener('mouseenter', () => {
      chip.style.transform = 'translate(-2px, -2px) scale(1.05) rotate(0deg)';
    });
    chip.addEventListener('mouseleave', () => {
      chip.style.transform = `rotate(${randomAngle}deg)`;
    });
  });

  // Jitter effect for stat boxes
  const statBoxes = document.querySelectorAll('.stat-box');
  statBoxes.forEach(box => {
    const randomAngle = (Math.random() * 2 - 1).toFixed(1); // -1deg to 1deg
    box.style.transform = `rotate(${randomAngle}deg)`;
  });
}

/**
 * Keyboard Accessibility & Smooth Scrolling adjustments
 */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Calculate offset for sticky nav bar (approx 100px)
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - 100;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
