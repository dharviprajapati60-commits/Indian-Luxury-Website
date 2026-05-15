// animations.js - GSAP and ScrollTrigger Logic

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  // Sync Lenis with GSAP ScrollTrigger
  if (window.lenis) {
    window.lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      window.lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
  }

  // Preloader Animation
  const preloaderAnimation = () => {
    const tl = gsap.timeline();
    
    // Animate progress bar
    tl.to('.preloader-bar', {
      width: '100%',
      duration: 1.5,
      ease: 'power2.inOut'
    })
    // Hide text
    .to('.preloader-text span', {
      y: '-100%',
      duration: 0.8,
      ease: 'power3.inOut'
    }, '-=0.4')
    // Slide up preloader
    .to('#preloader', {
      yPercent: -100,
      duration: 1,
      ease: 'power4.inOut',
      onComplete: () => {
        document.getElementById('preloader').style.display = 'none';
        initPageAnimations();
      }
    });
  };

  // Run Preloader
  if (document.getElementById('preloader')) {
    preloaderAnimation();
  } else {
    initPageAnimations();
  }

  // Initialize Page Animations
  function initPageAnimations() {
    
    // 1. Hero Text Reveal
    if (document.querySelector('.hero-title')) {
      gsap.to('.hero-title .word', {
        y: '0%',
        opacity: 1,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power4.out',
        delay: 0.2
      });
    }

    // 2. Scroll Animations (Fade Up)
    const fadeUps = document.querySelectorAll('.fade-up');
    fadeUps.forEach(element => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out'
      });
    });

    // 3. Image Mask Reveal
    const masks = document.querySelectorAll('.mask-reveal');
    masks.forEach(mask => {
      ScrollTrigger.create({
        trigger: mask,
        start: 'top 80%',
        onEnter: () => mask.classList.add('revealed'),
        once: true
      });
    });

    // 4. Parallax Images
    const parallaxImgs = document.querySelectorAll('.parallax-img');
    parallaxImgs.forEach(img => {
      gsap.to(img, {
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
        yPercent: 20,
        ease: 'none'
      });
    });

    // 5. Horizontal Scroll Section
    const horizontalSection = document.querySelector('.horizontal-scroll-section');
    if (horizontalSection) {
      const container = horizontalSection.querySelector('.horizontal-container');
      const items = gsap.utils.toArray('.horizontal-item');
      
      gsap.to(items, {
        xPercent: -100 * (items.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: horizontalSection,
          pin: true,
          scrub: 1,
          snap: 1 / (items.length - 1),
          end: () => "+=" + container.offsetWidth
        }
      });
    }
  }
});
