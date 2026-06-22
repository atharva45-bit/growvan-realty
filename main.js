/**
 * Growvan Realty — Dynamic Hero Page Interactive Controls
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const introOverlay = document.getElementById('intro-overlay');
  const introVideo = document.getElementById('intro-video');
  const skipBtn = document.getElementById('skip-btn');
  const logoOverlay = document.getElementById('logo-overlay');
  const logoBox = document.querySelector('.logo-reveal-box');
  const mainContent = document.getElementById('main-content');
  
  let isTransitioned = false;

  // ----------------------------------------------------
  // 1. INTRO TRANSITION LOGIC
  // ----------------------------------------------------
  
  // Start transition to logo and then to home page
  function startTransition() {
    if (isTransitioned) return;
    isTransitioned = true;

    // Step 1: Collapse/Fade the video overlay
    introOverlay.classList.add('collapse');
    
    // Pause video to save performance
    setTimeout(() => {
      introVideo.pause();
    }, 1800);

    // Step 2: Show the logo overlay and trigger reveal & shine
    setTimeout(() => {
      logoOverlay.classList.remove('hidden');
      logoBox.classList.add('reveal');
      
      // Delay the gold sheen shimmer slightly for maximum impact
      setTimeout(() => {
        logoBox.classList.add('shine');
      }, 300);
      
    }, 400); // Trigger while video is shrinking

    // Step 3: Transition from logo overlay to main landing page
    setTimeout(() => {
      // Fade out logo overlay
      logoOverlay.classList.add('fade-out');
      
      // Reveal main content
      mainContent.classList.remove('hidden');
      
      // Cleanup logo overlay completely from DOM after fade-out transition completes
      setTimeout(() => {
        logoOverlay.style.display = 'none';
        introOverlay.style.display = 'none';
      }, 1500);

    }, 3800); // Hold logo for 3.8s total (reveal + shimmer)
  }

  // Trigger skip on click
  skipBtn.addEventListener('click', () => {
    startTransition();
  });

  // Auto transition after 6.5 seconds (or if video ends)
  introVideo.addEventListener('timeupdate', () => {
    if (introVideo.currentTime >= 6.5) {
      startTransition();
    }
  });

  introVideo.addEventListener('ended', () => {
    startTransition();
  });

  // Safe fallback: if video fails to play or load, transition anyway after 8 seconds
  setTimeout(() => {
    startTransition();
  }, 8000);

  // ----------------------------------------------------
  // 2. HERO SHOWCASE SLIDER LOGIC
  // ----------------------------------------------------
  const slides = document.querySelectorAll('.slide');
  const indicators = document.querySelectorAll('.indicator');
  const prevBtn = document.querySelector('.slider-arrow.prev');
  const nextBtn = document.querySelector('.slider-arrow.next');
  
  let currentSlideIndex = 0;
  let slideInterval;

  function showSlide(index) {
    // Handle wrap-around index
    if (index >= slides.length) {
      currentSlideIndex = 0;
    } else if (index < 0) {
      currentSlideIndex = slides.length - 1;
    } else {
      currentSlideIndex = index;
    }

    // Toggle slide classes
    slides.forEach((slide, idx) => {
      if (idx === currentSlideIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Toggle indicator classes
    indicators.forEach((indicator, idx) => {
      if (idx === currentSlideIndex) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
  }

  function nextSlide() {
    showSlide(currentSlideIndex + 1);
  }

  function prevSlide() {
    showSlide(currentSlideIndex - 1);
  }

  // Manual Controls
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetSlideTimer();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetSlideTimer();
  });

  indicators.forEach(indicator => {
    indicator.addEventListener('click', (e) => {
      const targetIdx = parseInt(e.target.getAttribute('data-index'));
      showSlide(targetIdx);
      resetSlideTimer();
    });
  });

  // Auto Slide Interval
  function startSlideTimer() {
    slideInterval = setInterval(nextSlide, 6000);
  }

  function resetSlideTimer() {
    clearInterval(slideInterval);
    startSlideTimer();
  }

  // Start timer
  startSlideTimer();

  // ----------------------------------------------------
  // 3. SEARCH FILTER TAB SWITCHING
  // ----------------------------------------------------
  const tabButtons = document.querySelectorAll('.tab-btn');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      tabButtons.forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      
      const tabType = e.target.getAttribute('data-tab');
      // Dynamic adjustments can be made based on tab selected (e.g. placeholder pricing, custom options)
      const priceSelect = document.getElementById('price-select');
      if (tabType === 'rent') {
        priceSelect.innerHTML = `
          <option value="low">$5k – $15k / mo</option>
          <option value="mid">$15k – $30k / mo</option>
          <option value="high">$30k+ / mo</option>
        `;
      } else if (tabType === 'buy') {
        priceSelect.innerHTML = `
          <option value="low">$2M – $5M</option>
          <option value="mid">$5M – $10M</option>
          <option value="high">$10M+</option>
        `;
      } else if (tabType === 'sell') {
        priceSelect.innerHTML = `
          <option value="low">Free Valuation</option>
          <option value="mid">Premium Listing Advisory</option>
          <option value="high">Private Auction</option>
        `;
      }
    });
  });

  // ----------------------------------------------------
  // 4. HEADER NAV HIGHLIGHTING
  // ----------------------------------------------------
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      navItems.forEach(nav => nav.classList.remove('active'));
      e.target.classList.add('active');
    });
  });

});
