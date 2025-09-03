const card = document.querySelector('.card');
const book = document.querySelector('.book');
const pages = Array.from(document.querySelectorAll('.page'));
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const navButtons = document.querySelector('.navigation-buttons');

let currentPage = 0;
const totalPages = pages.length;
let isAnimating = false;

function initPages() {
  // Set initial z-index and rotation for all pages
  pages.forEach((page, index) => {
    // Page 1 should be at the bottom but visible
    if (index === 0) {
      page.style.zIndex = totalPages;
      gsap.set(page, { rotationY: 0 });
    } 
    // Other pages should be stacked in reverse order
    else {
      page.style.zIndex = totalPages - index - 1;
      gsap.set(page, { rotationY: 0 });
    }
  });
}

function updatePage() {
  if (isAnimating) return;
  isAnimating = true;

  // Update button states
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage >= totalPages - 1;

  // Animate pages
  pages.forEach((page, index) => {
    if (index === 0) {
      // Keep page 1 always visible at the bottom
      gsap.to(page, { 
        duration: 0.4, 
        rotationY: 0,
        zIndex: totalPages,
        ease: "power2.out",
        onComplete: () => { if (index === pages.length - 1) isAnimating = false; }
      });
    } 
    // Pages before or at current page should be flipped
    else if (index <= currentPage) {
      gsap.to(page, { 
        duration: 0.6, 
        rotationY: -180,
        zIndex: totalPages + index, // Higher z-index for flipped pages
        ease: "power2.inOut",
        onComplete: () => { if (index === pages.length - 1) isAnimating = false; }
      });
    } 
    // Pages after current page should be unflipped
    else {
      gsap.to(page, { 
        duration: 0.6, 
        rotationY: 0,
        zIndex: totalPages - index, // Lower z-index for unflipped pages
        ease: "power2.inOut",
        onComplete: () => { if (index === pages.length - 1) isAnimating = false; }
      });
    }
  });
}

// Navigation event listeners
prevBtn.addEventListener('click', () => {
  if (currentPage > 0 && !isAnimating) {
    currentPage--;
    updatePage();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentPage < totalPages - 1 && !isAnimating) {
    currentPage++;
    updatePage();
  }
});

// Initial card click animation
card.addEventListener('click', () => {
  card.style.pointerEvents = 'none';
  gsap.to(card, {
    y: '-100vh',
    duration: 1,
    ease: 'power2.inOut',
    onComplete: () => {
      card.style.display = 'none';
      book.classList.add('active');  
      gsap.to(book, { 
        autoAlpha: 1, 
        pointerEvents: 'auto',
        duration: 0.5 
      });
      gsap.to(navButtons, { 
        autoAlpha: 1, 
        pointerEvents: 'auto',
        duration: 0.5 
      });
      // Initialize pages after animations
      initPages();
      updatePage();
    }
  });
});

// Initialize
initPages();
