/* =====================================================
   Mangalam HDPE Pipes — Script
   =====================================================
   File Structure:
   1. Init / DOMContentLoaded
   2. Sticky Header (IntersectionObserver)
   3. Hamburger Menu
   4. Image Carousel
   5. Zoom on Hover (Pattern B — magnifier preview)
   6. Process Tabs
   7. FAQ Accordion
   8. Smooth Scroll (data-scroll-to)
   9. Contact Form
   ===================================================== */

(function () {
  'use strict';

  /* ===== 1. INIT ===== */
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initStickyHeader();
    initHamburgerMenu();
    initCarousel();
    initZoom();
    initProcessTabs();
    initFAQ();
    initSmoothScroll();
    initContactForm();
  }


  /* ===== 2. STICKY HEADER ===== */
  /**
   * Uses IntersectionObserver to detect when the hero section leaves
   * the viewport. When it does, the sticky header slides in via a
   * CSS class toggle. This avoids layout thrashing from repeated
   * scroll-position reads.
   */
  function initStickyHeader() {
    const stickyHeader = document.getElementById('stickyHeader');
    const heroSection = document.getElementById('home');

    if (!stickyHeader || !heroSection) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            // Hero is visible → hide sticky header
            stickyHeader.classList.remove('header--visible');
          } else {
            // Hero has scrolled out → show sticky header
            stickyHeader.classList.add('header--visible');
          }
        });
      },
      {
        /* Trigger when the bottom edge of the hero leaves the top of
           the viewport. A threshold of 0 means "as soon as any part
           of the hero is not intersecting". rootMargin shifts the
           detection zone slightly to account for the sticky header
           height. */
        threshold: 0,
        rootMargin: '-1px 0px 0px 0px'
      }
    );

    observer.observe(heroSection);
  }


  /* ===== 3. HAMBURGER MENU ===== */
  function initHamburgerMenu() {
    // Sticky header hamburger
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    // Static header hamburger
    const hamburgerBtnStatic = document.getElementById('hamburgerBtnStatic');

    if (hamburgerBtn && mobileMenu) {
      hamburgerBtn.addEventListener('click', function () {
        const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
        hamburgerBtn.setAttribute('aria-expanded', String(!isExpanded));
        mobileMenu.setAttribute('aria-hidden', String(isExpanded));
      });
    }

    // Static header shares the same mobile menu behavior
    if (hamburgerBtnStatic && mobileMenu) {
      hamburgerBtnStatic.addEventListener('click', function () {
        const isExpanded = hamburgerBtnStatic.getAttribute('aria-expanded') === 'true';
        hamburgerBtnStatic.setAttribute('aria-expanded', String(!isExpanded));
        // We reuse the sticky header's mobile menu for simplicity
        mobileMenu.setAttribute('aria-hidden', String(isExpanded));
      });
    }

    // Close mobile menu when a link is clicked
    if (mobileMenu) {
      mobileMenu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          mobileMenu.setAttribute('aria-hidden', 'true');
          if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', 'false');
          if (hamburgerBtnStatic) hamburgerBtnStatic.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }


  /* ===== 4. IMAGE CAROUSEL ===== */
  function initCarousel() {
    const mainImage = document.getElementById('mainImage');
    const thumbnailsContainer = document.getElementById('thumbnails');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (!mainImage || !thumbnailsContainer) return;

    const images = [];
    const thumbButtons = thumbnailsContainer.querySelectorAll('.carousel__thumb');
    // Build image array from thumbnail src attributes,
    // converting thumbnail URLs (w=200) to full-resolution (w=800),
    // and local thumbnail paths (_thumb.jpg) to full-resolution (.jpg)
    thumbButtons.forEach(function (thumb) {
      const img = thumb.querySelector('img');
      if (img) {
        const fullSrc = img.src.replace('w=200', 'w=800').replace('_thumb.jpg', '.jpg');
        images.push(fullSrc);
      }
    });

    if (images.length === 0) return;

    let currentIndex = 0;

    function goToSlide(index) {
      // Wrap around (infinite loop)
      currentIndex = ((index % images.length) + images.length) % images.length;
      mainImage.src = images[currentIndex];
      mainImage.alt = 'HDPE Pipe product image ' + (currentIndex + 1);

      // Update thumbnail active state
      thumbButtons.forEach(function (thumb, i) {
        if (i === currentIndex) {
          thumb.classList.add('carousel__thumb--active');
          thumb.setAttribute('aria-selected', 'true');
        } else {
          thumb.classList.remove('carousel__thumb--active');
          thumb.setAttribute('aria-selected', 'false');
        }
      });

      // Reset zoom when changing slides
      const zoomResult = document.getElementById('zoomResult');
      if (zoomResult) {
        zoomResult.classList.remove('carousel__zoom-result--visible');
      }
    }

    // Arrow buttons
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentIndex + 1);
      });
    }

    // Thumbnail clicks (event delegation)
    thumbnailsContainer.addEventListener('click', function (e) {
      const thumb = e.target.closest('.carousel__thumb');
      if (thumb) {
        const index = parseInt(thumb.dataset.index, 10);
        if (!isNaN(index)) goToSlide(index);
      }
    });

    // Keyboard navigation (ArrowLeft/ArrowRight when carousel is focused)
    const carousel = document.getElementById('carousel');
    if (carousel) {
      carousel.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToSlide(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToSlide(currentIndex + 1);
        }
      });
    }

    // Touch / Swipe support
    initTouchSwipe(carousel, function (direction) {
      if (direction === 'left') goToSlide(currentIndex + 1);
      if (direction === 'right') goToSlide(currentIndex - 1);
    });
  }

  /**
   * Generic touch-swipe detector.
   * Detects horizontal swipes on the given element and calls
   * the callback with 'left' or 'right'.
   */
  function initTouchSwipe(element, callback) {
    if (!element) return;

    let startX = 0;
    let startY = 0;
    const SWIPE_THRESHOLD = 50; // minimum px distance to count as swipe

    element.addEventListener('touchstart', function (e) {
      startX = e.changedTouches[0].clientX;
      startY = e.changedTouches[0].clientY;
    }, { passive: true });

    element.addEventListener('touchend', function (e) {
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const diffX = endX - startX;
      const diffY = endY - startY;

      // Only trigger if horizontal swipe is dominant
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > SWIPE_THRESHOLD) {
        callback(diffX < 0 ? 'left' : 'right');
      }
    }, { passive: true });
  }


  /* ===== 5. ZOOM ON HOVER (Pattern B — Magnifier Preview) ===== */
  /**
   * When zoom mode is toggled on (via the zoom button), hovering
   * over the main carousel image shows a zoomed-in preview in the
   * adjacent zoom-result panel. The zoomed background-position
   * tracks the cursor position relative to the image.
   *
   * Only active on devices with hover + fine pointer (i.e., not touch).
   * Checked via @media in CSS, but also gated in JS for safety.
   */
  function initZoom() {
    const mainWrapper = document.querySelector('.carousel__main-wrapper');
    const mainImage = document.getElementById('mainImage');
    const zoomResult = document.getElementById('zoomResult');
    const zoomToggle = document.getElementById('zoomToggle');

    if (!mainWrapper || !mainImage || !zoomResult || !zoomToggle) return;

    // Check if device supports hover (non-touch)
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!supportsHover) return;

    let zoomActive = false;
    const ZOOM_LEVEL = 2.5; // 250% zoom

    zoomToggle.addEventListener('click', function () {
      zoomActive = !zoomActive;
      zoomToggle.classList.toggle('carousel__zoom-toggle--active', zoomActive);
      mainWrapper.classList.toggle('carousel__main-wrapper--zoom-active', zoomActive);

      if (!zoomActive) {
        zoomResult.classList.remove('carousel__zoom-result--visible');
      }
    });

    mainWrapper.addEventListener('mousemove', function (e) {
      if (!zoomActive) return;

      const rect = mainImage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Ensure cursor is within the image bounds
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        zoomResult.classList.remove('carousel__zoom-result--visible');
        return;
      }

      /* Calculate background-position as percentages so the zoomed
         background scrolls to show the area under the cursor. */
      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;

      zoomResult.style.backgroundImage = 'url("' + mainImage.src + '")';
      zoomResult.style.backgroundSize = (rect.width * ZOOM_LEVEL) + 'px ' + (rect.height * ZOOM_LEVEL) + 'px';
      zoomResult.style.backgroundPosition = xPercent + '% ' + yPercent + '%';

      zoomResult.classList.add('carousel__zoom-result--visible');
    });

    mainWrapper.addEventListener('mouseleave', function () {
      zoomResult.classList.remove('carousel__zoom-result--visible');
    });
  }


  /* ===== 6. PROCESS TABS ===== */
  function initProcessTabs() {
    const tabContainer = document.querySelector('.process__tabs');
    const panelContainer = document.getElementById('processPanel');

    if (!tabContainer || !panelContainer) return;

    const tabs = tabContainer.querySelectorAll('.process__tab');
    const panels = panelContainer.querySelectorAll('.process__content');

    // Event delegation on the tab container
    tabContainer.addEventListener('click', function (e) {
      const clickedTab = e.target.closest('.process__tab');
      if (!clickedTab) return;

      const stepIndex = clickedTab.dataset.step;

      // Update tab states
      tabs.forEach(function (tab) {
        const isActive = tab.dataset.step === stepIndex;
        tab.classList.toggle('process__tab--active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });

      // Show corresponding panel
      panels.forEach(function (panel) {
        const isVisible = panel.dataset.step === stepIndex;
        panel.hidden = !isVisible;
      });
    });
  }


  /* ===== 7. FAQ ACCORDION ===== */
  function initFAQ() {
    const faqList = document.getElementById('faqList');
    if (!faqList) return;

    // Event delegation — single listener on the FAQ container
    faqList.addEventListener('click', function (e) {
      const questionBtn = e.target.closest('.faq__question');
      if (!questionBtn) return;

      const faqItem = questionBtn.closest('.faq__item');
      const answer = faqItem.querySelector('.faq__answer');
      const isOpen = faqItem.classList.contains('faq__item--open');

      // Close all other FAQ items (accordion behavior)
      faqList.querySelectorAll('.faq__item--open').forEach(function (openItem) {
        if (openItem !== faqItem) {
          openItem.classList.remove('faq__item--open');
          openItem.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
          openItem.querySelector('.faq__answer').setAttribute('aria-hidden', 'true');
        }
      });

      // Toggle clicked item
      faqItem.classList.toggle('faq__item--open', !isOpen);
      questionBtn.setAttribute('aria-expanded', String(!isOpen));
      answer.setAttribute('aria-hidden', String(isOpen));
    });
  }


  /* ===== 8. SMOOTH SCROLL ===== */
  /**
   * All elements with [data-scroll-to="sectionId"] will smoothly
   * scroll to the target section on click.
   */
  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-scroll-to]');
      if (!trigger) return;

      const targetId = trigger.dataset.scrollTo;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }


  /* ===== 9. CONTACT FORM ===== */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Simple validation
      const name = form.querySelector('#contactName');
      const email = form.querySelector('#contactEmail');
      let valid = true;

      if (!name.value.trim()) {
        name.style.borderColor = '#ef4444';
        valid = false;
      } else {
        name.style.borderColor = '';
      }

      if (!email.value.trim() || !email.value.includes('@')) {
        email.style.borderColor = '#ef4444';
        valid = false;
      } else {
        email.style.borderColor = '';
      }

      if (valid) {
        /* ASSUMPTION: No backend endpoint exists. Show success
           message and reset the form. */
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Enquiry Sent!';
        submitBtn.disabled = true;
        submitBtn.style.background = '#16a34a';
        submitBtn.style.borderColor = '#16a34a';

        setTimeout(function () {
          form.reset();
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.style.background = '';
          submitBtn.style.borderColor = '';
        }, 3000);
      }
    });
  }

})();
