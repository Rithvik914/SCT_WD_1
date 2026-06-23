document.addEventListener('DOMContentLoaded', () => {
  // 1. Inject the Navbar and Mobile Drawer HTML
  injectNavbar();

  // 2. DOM Elements
  const header = document.querySelector('.site-header');
  const burger = document.querySelector('.burger');
  const mobileNav = document.querySelector('.nav-mobile');
  const navOverlay = document.querySelector('.nav-overlay');
  const desktopLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.nav-link-mobile');
  const navMenu = document.querySelector('.nav-menu');
  const indicator = document.querySelector('.nav-indicator');

  // 3. Highlight Current Page Active State
  setActivePage(desktopLinks, mobileLinks);

  // 4. Scroll Event - Sticky Glass Header
  handleScroll(header);
  window.addEventListener('scroll', () => handleScroll(header));

  // 5. Desktop Menu Indicator Hover Effect (Liquid Pill Indicator)
  initHoverIndicator(navMenu, indicator, desktopLinks);

  // 6. Mobile Menu Logic
  if (burger && mobileNav && navOverlay) {
    burger.addEventListener('click', toggleMobileMenu);
    navOverlay.addEventListener('click', closeMobileMenu);
    
    // Close mobile menu when links are clicked
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // 7. Dynamic Cursor Light Interaction for Glass Cards
  initCardHoverGlow();
});

/**
 * Injects the navigation header structure into the body.
 */
function injectNavbar() {
  const headerHTML = `
    <header class="site-header">
      <div class="container nav-container">
        <a href="index.html" class="logo">
          <div class="logo-icon">A</div>
          AETHER<span class="text-gradient">LABS</span>
        </a>
        
        <nav class="nav-menu">
          <div class="nav-indicator"></div>
          <a href="index.html" class="nav-link" data-page="home">Home</a>
          <a href="services.html" class="nav-link" data-page="services">Services</a>
          <a href="portfolio.html" class="nav-link" data-page="portfolio">Portfolio</a>
          <a href="contact.html" class="nav-link" data-page="contact">Contact</a>
        </nav>
        
        <div class="header-action">
          <a href="contact.html" class="btn btn-primary">
            Get Started
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
        
        <button class="burger" aria-label="Toggle Navigation">
          <div class="burger-line"></div>
        </button>
      </div>
    </header>

    <div class="nav-overlay"></div>

    <div class="nav-mobile">
      <div class="nav-menu-mobile">
        <a href="index.html" class="nav-link-mobile" data-page="home">Home</a>
        <a href="services.html" class="nav-link-mobile" data-page="services">Services</a>
        <a href="portfolio.html" class="nav-link-mobile" data-page="portfolio">Portfolio</a>
        <a href="contact.html" class="nav-link-mobile" data-page="contact">Contact</a>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('afterbegin', headerHTML);
}

/**
 * Highlights the active page depending on the URL path.
 */
function setActivePage(desktopLinks, mobileLinks) {
  const currentPath = window.location.pathname.toLowerCase();
  
  // Set fallback active (home) if pathname is empty or just "/"
  let pageName = 'home';
  if (currentPath.includes('services')) {
    pageName = 'services';
  } else if (currentPath.includes('portfolio')) {
    pageName = 'portfolio';
  } else if (currentPath.includes('contact')) {
    pageName = 'contact';
  }

  // Add active classes
  desktopLinks.forEach(link => {
    if (link.getAttribute('data-page') === pageName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  mobileLinks.forEach(link => {
    if (link.getAttribute('data-page') === pageName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Controls sticky navigation style on scroll.
 */
function handleScroll(header) {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

/**
 * Initializes the liquid pill hover background for navigation links.
 */
function initHoverIndicator(navMenu, indicator, links) {
  if (!navMenu || !indicator) return;

  function moveIndicator(targetLink) {
    indicator.style.left = `${targetLink.offsetLeft}px`;
    indicator.style.width = `${targetLink.offsetWidth}px`;
    indicator.style.top = `${targetLink.offsetTop}px`;
    indicator.style.height = `${targetLink.offsetHeight}px`;
    indicator.classList.add('active');
  }

  function resetToActive() {
    const activeLink = Array.from(links).find(link => link.classList.contains('active'));
    if (activeLink) {
      moveIndicator(activeLink);
    } else {
      indicator.classList.remove('active');
    }
  }

  // Initial positioning based on active page
  setTimeout(resetToActive, 100);

  // Hover animations
  links.forEach(link => {
    link.addEventListener('mouseenter', (e) => {
      moveIndicator(e.target);
    });
  });

  navMenu.addEventListener('mouseleave', () => {
    resetToActive();
  });

  // Handle window resizing to keep bounds aligned
  window.addEventListener('resize', resetToActive);
}

/**
 * Toggles mobile drawer menu states.
 */
function toggleMobileMenu() {
  const burger = document.querySelector('.burger');
  const mobileNav = document.querySelector('.nav-mobile');
  const navOverlay = document.querySelector('.nav-overlay');

  burger.classList.toggle('active');
  mobileNav.classList.toggle('open');
  navOverlay.classList.toggle('visible');

  // Prevent scroll when menu is open
  if (mobileNav.classList.contains('open')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

/**
 * Closes mobile drawer menu.
 */
function closeMobileMenu() {
  const burger = document.querySelector('.burger');
  const mobileNav = document.querySelector('.nav-mobile');
  const navOverlay = document.querySelector('.nav-overlay');

  burger.classList.remove('active');
  mobileNav.classList.remove('open');
  navOverlay.classList.remove('visible');
  document.body.style.overflow = '';
}

/**
 * Adds card hover glow tracking for interactive cards.
 */
function initCardHoverGlow() {
  const cards = document.querySelectorAll('.card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}
