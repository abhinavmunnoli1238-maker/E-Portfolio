/* ----------------------------------------------------
   ABHINAV E-PORTFOLIO INTERACTIVE LOGIC & ANIMATIONS
   ---------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------
     1. NEURAL NETWORK CANVAS BACKGROUND
     -------------------------------------------------- */
  const canvas = document.getElementById('neural-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;
    
    // Mouse coordinates track
    const mouse = {
      x: null,
      y: null,
      radius: 140
    };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Particle Blueprint class
    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        // Speeds
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
        this.color = 'rgba(6, 182, 212, 0.45)'; // Cyan tint
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        // Bounce off canvas edges
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
        
        this.x += this.vx;
        this.y += this.vy;
      }
    }

    // Set canvas sizes and particle counts
    function initCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      particles = [];
      // Calculate particle density based on screen dimensions
      const particleDensity = Math.floor((canvas.width * canvas.height) / 11000);
      const limitParticles = Math.min(particleDensity, 100); // Max 100 particles for performance
      
      for (let i = 0; i < limitParticles; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        particles.push(new Particle(x, y));
      }
    }

    // Connect particles with neural-like lines
    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            // Calculate line opacity based on proximity
            const opacity = 1 - (dist / 110);
            ctx.strokeStyle = `rgba(168, 85, 247, ${opacity * 0.15})`; // Purple tint lines
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }

        // Draw connections to mouse cursor
        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const opacity = 1 - (dist / mouse.radius);
            ctx.strokeStyle = `rgba(6, 182, 212, ${opacity * 0.22})`; // Cyan links to mouse
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
    }

    // Render loop
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      drawLines();
      animationFrameId = requestAnimationFrame(animate);
    }

    // Init & Listen resize
    initCanvas();
    animate();

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initCanvas();
      }, 150);
    });

    // Pause canvas if page is not active/visible
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        animate();
      }
    });
  }


  /* --------------------------------------------------
     2. DYNAMIC HERO SUBTITLE TYPING
     -------------------------------------------------- */
  const typedTextEl = document.getElementById('typed-text');
  if (typedTextEl) {
    const roles = [
      "Artificial Intelligence & ML",
      "Python & C Programming",
      "Algorithmic Problem Solving",
      "Software Development"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        // Remove characters
        typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Deletes faster
      } else {
        // Add characters
        typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100; // Normal typing speed
      }

      // Handle transition states
      if (!isDeleting && charIndex === currentRole.length) {
        // Finished typing role, pause before deletion
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        // Finished deleting role, move to next role
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before typing next role
      }

      setTimeout(typeEffect, typingSpeed);
    }

    // Start typing loop after 500ms
    setTimeout(typeEffect, 500);
  }


  /* --------------------------------------------------
     3. FLOATING NAVBAR & MOBILE TOGGLE MENU
     -------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Shrink navbar on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile drawer opening
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile menu on click link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }


  /* --------------------------------------------------
     4. PROJECT DETAIL MODALS
     -------------------------------------------------- */
  const modalTriggers = document.querySelectorAll('.modal-trigger');
  const modals = document.querySelectorAll('.modal');
  const modalCloses = document.querySelectorAll('.modal-close');
  const modalBackdrops = document.querySelectorAll('.modal-backdrop');

  // Open modal
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.getAttribute('data-modal');
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.classList.add('active');
        targetModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Freeze body scroll
      }
    });
  });

  // Close modals function
  function closeAllModals() {
    modals.forEach(modal => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = ''; // Resume scrolling
  }

  // Close via button
  modalCloses.forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  // Close via background backdrop click
  modalBackdrops.forEach(backdrop => {
    backdrop.addEventListener('click', closeAllModals);
  });

  // Close via escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });


  /* --------------------------------------------------
     5. SCROLL REVEAL (FADE-IN ANIMATION)
     -------------------------------------------------- */
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if (revealElements.length > 0) {
    const observerOptions = {
      root: null, // Viewport
      threshold: 0.12, // Element is 12% visible
      rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Unobserve after fade in
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  }


  /* --------------------------------------------------
     6. CONTACT FORM VALIDATION & SIMULATION
     -------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm && formSuccess) {
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    // Email address regex validator
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Reset validations helper
    function clearValidationErrors() {
      nameInput.classList.remove('invalid');
      emailInput.classList.remove('invalid');
      messageInput.classList.remove('invalid');
      
      nameError.style.display = 'none';
      emailError.style.display = 'none';
      messageError.style.display = 'none';
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearValidationErrors();
      
      let isValid = true;

      // Check Name
      if (nameInput.value.trim() === '') {
        nameInput.classList.add('invalid');
        nameError.style.display = 'block';
        isValid = false;
      }

      // Check Email
      if (emailInput.value.trim() === '' || !emailRegex.test(emailInput.value.trim())) {
        emailInput.classList.add('invalid');
        emailError.style.display = 'block';
        isValid = false;
      }

      // Check Message
      if (messageInput.value.trim() === '') {
        messageInput.classList.add('invalid');
        messageError.style.display = 'block';
        isValid = false;
      }

      if (isValid) {
        // Disable submission button and fields during simulated send
        const submitBtn = document.getElementById('form-submit-btn');
        const submitSpan = submitBtn.querySelector('span');
        const originalText = submitSpan.textContent;
        
        submitBtn.disabled = true;
        submitSpan.textContent = 'Sending...';

        nameInput.disabled = true;
        emailInput.disabled = true;
        messageInput.disabled = true;

        // Simulate request delay
        setTimeout(() => {
          // Store locally in database simulator (localStorage)
          const messageObject = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim(),
            timestamp: new Date().toISOString()
          };
          
          const existingMessages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
          existingMessages.push(messageObject);
          localStorage.setItem('portfolio_messages', JSON.stringify(existingMessages));

          // Reveal success panels
          formSuccess.classList.add('active');
          formSuccess.setAttribute('aria-hidden', 'false');

          // Reset forms elements
          contactForm.reset();
          submitBtn.disabled = false;
          submitSpan.textContent = originalText;
          
          nameInput.disabled = false;
          emailInput.disabled = false;
          messageInput.disabled = false;
        }, 1200);
      }
    });
  }

});
