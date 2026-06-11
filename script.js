/* ========================================
   DR. RAHUL — Premium Doctor Website
   Interactive Scripts
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── Preloader ──
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 800);
  });

  // Fallback: hide preloader after 3 seconds even if load event is delayed
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 3000);


  // ── Hero Particles ──
  const particlesContainer = document.getElementById('heroParticles');
  if (particlesContainer) {
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = Math.random() * 10 + 's';
      particle.style.width = (Math.random() * 4 + 2) + 'px';
      particle.style.height = particle.style.width;
      particlesContainer.appendChild(particle);
    }
  }


  // ── Navbar Scroll Effect ──
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Sticky navbar
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    // Active nav link
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // Back to top click
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // ── Mobile Menu ──
  const navToggle = document.getElementById('navToggle');
  const navLinksContainer = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinksContainer.classList.remove('open');
    });
  });


  // ── Scroll Reveal Animations ──
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // ── Stats Counter Animation ──
  const statNumbers = document.querySelectorAll('[data-target]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const isDecimal = el.dataset.decimal === 'true';
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const current = easeOut * target;

          if (isDecimal) {
            el.textContent = current.toFixed(1);
          } else if (target >= 1000) {
            el.textContent = Math.floor(current).toLocaleString() + '+';
          } else {
            el.textContent = Math.floor(current) + '+';
          }

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          }
        }

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));


  // ── Appointment Date Picker Logic ──
  const dateInput = document.getElementById('appointmentDate');
  if (dateInput) {
    // Set minimum date to today
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    dateInput.setAttribute('min', todayStr);

    // Set max date to 30 days from now
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    dateInput.setAttribute('max', maxDate.toISOString().split('T')[0]);

    // Disable Sundays
    dateInput.addEventListener('input', function () {
      const selectedDate = new Date(this.value + 'T00:00:00');
      if (selectedDate.getDay() === 0) {
        alert('Sorry, the clinic is closed on Sundays. Please choose another day.');
        this.value = '';
      }
    });
  }


  // ── Time Slot Selection ──
  let selectedTimeSlot = null;
  const timeSlots = document.querySelectorAll('.time-slot');

  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      timeSlots.forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      selectedTimeSlot = slot.dataset.time;
    });
  });


  // ── Appointment Form Submission ──
  const appointmentForm = document.getElementById('appointmentForm');
  const submitBtn = document.getElementById('submitBtn');

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Clear errors
      document.querySelectorAll('.form-error').forEach(err => err.classList.remove('show'));
      document.querySelectorAll('.form-control').forEach(ctrl => ctrl.classList.remove('error'));

      // Validate
      let isValid = true;
      const name = document.getElementById('patientName').value.trim();
      const phone = document.getElementById('patientPhone').value.trim();
      const date = document.getElementById('appointmentDate').value;
      const service = document.getElementById('appointmentService').value;
      const email = document.getElementById('patientEmail').value.trim();
      const message = document.getElementById('patientMessage').value.trim();

      if (!name) {
        document.getElementById('nameError').classList.add('show');
        document.getElementById('patientName').classList.add('error');
        isValid = false;
      }

      if (!phone || phone.length < 10) {
        document.getElementById('phoneError').classList.add('show');
        document.getElementById('patientPhone').classList.add('error');
        isValid = false;
      }

      if (!date) {
        document.getElementById('dateError').classList.add('show');
        document.getElementById('appointmentDate').classList.add('error');
        isValid = false;
      }

      if (!service) {
        document.getElementById('serviceError').classList.add('show');
        document.getElementById('appointmentService').classList.add('error');
        isValid = false;
      }

      if (!selectedTimeSlot) {
        document.getElementById('timeError').classList.add('show');
        isValid = false;
      }

      if (!isValid) return;

      // Generate booking ID
      const bookingId = 'DR-' + Date.now().toString(36).toUpperCase();

      // Save to localStorage
      const booking = {
        id: bookingId,
        name,
        phone,
        email,
        date,
        time: selectedTimeSlot,
        service,
        message,
        createdAt: new Date().toISOString()
      };

      const bookings = JSON.parse(localStorage.getItem('drRahulBookings') || '[]');
      bookings.push(booking);
      localStorage.setItem('drRahulBookings', JSON.stringify(bookings));

      // Show success modal
      document.getElementById('bookingId').textContent = bookingId;

      // Set WhatsApp share link
      const whatsappMsg = `Hi Dr. Rahul, I've booked an appointment.\n\n📋 Booking ID: ${bookingId}\n👤 Name: ${name}\n📞 Phone: ${phone}\n📅 Date: ${date}\n⏰ Time: ${selectedTimeSlot}\n🏥 Service: ${service}${message ? '\n💬 Message: ' + message : ''}\n\nPlease confirm my booking. Thank you!`;

      document.getElementById('modalWhatsappBtn').href =
        `https://wa.me/919764018181?text=${encodeURIComponent(whatsappMsg)}`;

      document.getElementById('successModal').classList.add('active');

      // Reset form
      appointmentForm.reset();
      timeSlots.forEach(s => s.classList.remove('selected'));
      selectedTimeSlot = null;
    });
  }


  // ── Book via WhatsApp Button ──
  const whatsappBookBtn = document.getElementById('whatsappBookBtn');
  if (whatsappBookBtn) {
    whatsappBookBtn.addEventListener('click', () => {
      const name = document.getElementById('patientName').value.trim() || 'Not provided';
      const phone = document.getElementById('patientPhone').value.trim() || 'Not provided';
      const date = document.getElementById('appointmentDate').value || 'Not selected';
      const service = document.getElementById('appointmentService').value || 'Not selected';
      const time = selectedTimeSlot || 'Not selected';
      const message = document.getElementById('patientMessage').value.trim();

      const whatsappMsg = `Hi Dr. Rahul, I'd like to book an appointment.\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n📅 Preferred Date: ${date}\n⏰ Preferred Time: ${time}\n🏥 Service: ${service}${message ? '\n💬 Symptoms: ' + message : ''}\n\nPlease confirm availability. Thank you!`;

      window.open(`https://wa.me/919764018181?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
    });
  }


  // ── Testimonials Carousel ──
  const track = document.getElementById('testimonialsTrack');
  const dotsContainer = document.getElementById('testimonialsDots');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');

  if (track) {
    const cards = track.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let autoplayInterval;

    // Create dots
    cards.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.classList.add('testimonials-dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.testimonials-dot');

    function goToSlide(index) {
      currentIndex = index;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[currentIndex].classList.add('active');
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % cards.length;
      goToSlide(currentIndex);
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      goToSlide(currentIndex);
    }

    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });

    // Autoplay
    function startAutoplay() {
      autoplayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoplay() {
      clearInterval(autoplayInterval);
      startAutoplay();
    }

    startAutoplay();

    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    track.addEventListener('mouseleave', startAutoplay);
  }


  // ── Working Hours Live Status ──
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  const statusMessage = document.getElementById('statusMessage');
  const hoursTable = document.getElementById('hoursTable');

  function updateClinicStatus() {
    const now = new Date();
    const day = now.getDay(); // 0=Sunday, 1=Monday, ...
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hours * 60 + minutes; // minutes since midnight

    // Highlight today's row
    if (hoursTable) {
      hoursTable.querySelectorAll('.hours-row').forEach(row => {
        row.classList.remove('today');
        const rowDay = parseInt(row.dataset.day);
        if (rowDay === day) {
          row.classList.add('today');
          const dayEl = row.querySelector('.hours-day');
          if (!dayEl.querySelector('.today-badge')) {
            const badge = document.createElement('span');
            badge.classList.add('today-badge');
            badge.textContent = 'TODAY';
            dayEl.appendChild(badge);
          }
        }
      });
    }

    let isOpen = false;
    let statusMsg = '';

    if (day === 0) {
      // Sunday
      statusMsg = 'The clinic is closed today (Sunday). We reopen Monday at 9:00 AM.';
    } else if (day === 6) {
      // Saturday: 9:00 AM - 2:00 PM
      if (currentTime >= 540 && currentTime < 840) {
        isOpen = true;
        const remaining = 840 - currentTime;
        statusMsg = `We're open! Closing in ${Math.floor(remaining / 60)}h ${remaining % 60}m.`;
      } else if (currentTime < 540) {
        statusMsg = `We open at 9:00 AM today. See you soon!`;
      } else {
        statusMsg = `We're closed for today. We reopen Monday at 9:00 AM.`;
      }
    } else {
      // Monday-Friday: 9:00 AM - 1:00 PM, 5:00 PM - 9:00 PM
      const morningStart = 540;  // 9:00 AM
      const morningEnd = 780;    // 1:00 PM
      const eveningStart = 1020; // 5:00 PM
      const eveningEnd = 1260;   // 9:00 PM

      if (currentTime >= morningStart && currentTime < morningEnd) {
        isOpen = true;
        const remaining = morningEnd - currentTime;
        statusMsg = `Morning session open! Break at 1:00 PM, evening from 5:00 PM.`;
      } else if (currentTime >= eveningStart && currentTime < eveningEnd) {
        isOpen = true;
        const remaining = eveningEnd - currentTime;
        statusMsg = `Evening session open! Closing in ${Math.floor(remaining / 60)}h ${remaining % 60}m.`;
      } else if (currentTime < morningStart) {
        statusMsg = `We open at 9:00 AM today. Good morning!`;
      } else if (currentTime >= morningEnd && currentTime < eveningStart) {
        statusMsg = `Afternoon break. Evening session starts at 5:00 PM.`;
      } else {
        statusMsg = `We're closed for today. See you tomorrow at 9:00 AM!`;
      }
    }

    if (statusDot && statusText && statusMessage) {
      if (isOpen) {
        statusDot.className = 'status-dot open';
        statusText.className = 'status-text open';
        statusText.textContent = 'We\'re Open Now';
      } else {
        statusDot.className = 'status-dot closed-dot';
        statusText.className = 'status-text closed-text';
        statusText.textContent = 'Currently Closed';
      }
      statusMessage.textContent = statusMsg;
    }
  }

  updateClinicStatus();
  setInterval(updateClinicStatus, 60000); // Update every minute


  // ── FAQ Accordion ──
  // (handled via onclick in HTML, but also set up here as backup)


  // ── Smooth Scroll for all anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});


// ── FAQ Toggle (Global Function) ──
function toggleFaq(element) {
  const faqItem = element.parentElement;
  const answer = faqItem.querySelector('.faq-answer');
  const isActive = faqItem.classList.contains('active');

  // Close all
  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('active');
    item.querySelector('.faq-answer').style.maxHeight = null;
  });

  // Open clicked if it wasn't already open
  if (!isActive) {
    faqItem.classList.add('active');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}


// ── Lightbox (Global Functions) ──
function openLightbox(element) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const imgSrc = element.querySelector('img').src;
  lightboxImg.src = imgSrc;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeModal();
  }
});


// ── Close Success Modal ──
function closeModal() {
  document.getElementById('successModal').classList.remove('active');
}
