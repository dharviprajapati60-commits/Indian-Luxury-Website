// main.js - Global Interactions

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lenis for Smooth Scrolling
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  // Expose lenis globally for GSAP integration
  window.lenis = lenis;

  // 2. Custom Cursor Logic
  const cursor = document.querySelector('.cursor');
  const cursorFollower = document.querySelector('.cursor-follower');

  if (cursor && cursorFollower) {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Immediately move the main dot
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    // Smooth follow for the outer ring
    function loop() {
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      
      cursorFollower.style.left = cursorX + 'px';
      cursorFollower.style.top = cursorY + 'px';
      
      requestAnimationFrame(loop);
    }
    loop();

    // Hover effect on links and buttons
    const interactables = document.querySelectorAll('a, button, .interactive');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.borderColor = 'transparent';
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.borderColor = 'var(--color-gold)';
      });
    });
  }

  // 3. Navbar Scrolled State
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 4. Testimonial Slider
  const testimonialContainer = document.querySelector('.testimonial-container');
  const dots = document.querySelectorAll('.testimonial-dot');
  if (testimonialContainer && dots.length > 0) {
    let currentSlide = 0;
    
    function goToSlide(index) {
      testimonialContainer.style.transform = `translateX(-${index * 33.333}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[index].classList.add('active');
      currentSlide = index;
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToSlide(index);
      });
    });

    // Auto slide
    setInterval(() => {
      let nextSlide = (currentSlide + 1) % dots.length;
      goToSlide(nextSlide);
    }, 6000);
  }
});
