/**
 * LIKITH B — PORTFOLIO INTERACTION CONTROLLER
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollObserver();
});

/* ==========================================================================
   1. MOBILE & TABLET NAVIGATION DRAWER
   ========================================================================== */
function toggleMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileNavDrawer');
    if (!btn || !drawer) return;

    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!isExpanded));
    drawer.hidden = isExpanded;
}

function closeMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileNavDrawer');
    if (!btn || !drawer) return;

    btn.setAttribute('aria-expanded', 'false');
    drawer.hidden = true;
}

/* ==========================================================================
   2. SKILLS CATEGORY FILTERING
   ========================================================================== */
function filterSkills(category, button) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
    });

    if (button) {
        button.classList.add('active');
        button.setAttribute('aria-selected', 'true');
    }

    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        const shouldShow = category === 'all' || cardCat === category;
        card.hidden = !shouldShow;
    });
}

/* ==========================================================================
   3. EMAIL COPY & STATUS TOAST
   ========================================================================== */
let toastTimeout;

function copyEmail() {
    const email = 'likith301206@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
            showToast('Email copied: ' + email);
        }).catch(() => {
            showToast('Email: ' + email);
        });
    } else {
        showToast('Email: ' + email);
    }
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3200);
}

/* ==========================================================================
   4. SCROLL OBSERVER FOR ACTIVE NAV HIGHLIGHT
   ========================================================================== */
function initScrollObserver() {
    const sections = document.querySelectorAll('main section[id]');
    const desktopLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const allLinks = [...desktopLinks, ...mobileLinks];

    if (!sections.length || !allLinks.length) return;

    function updateActiveNav() {
        let current = '';
        const scrollPosition = window.scrollY + 140;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        allLinks.forEach((link) => {
            const isMatch = link.getAttribute('href') === `#${current}`;
            link.classList.toggle('active', isMatch);
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
}

/* ==========================================================================
   5. ATS RESUME MODAL & PRINT HANDLER
   ========================================================================== */
let lastFocusedElement = null;

function openResumeModal(e) {
    if (e) e.preventDefault();
    closeMobileMenu();
    toggleModal(true);
}

function closeResumeModal(e) {
    if (e && e.target.id === 'resumeModal') {
        toggleModal(false);
    }
}

function toggleModal(show) {
    const modal = document.getElementById('resumeModal');
    if (!modal) return;

    if (show) {
        lastFocusedElement = document.activeElement;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        const closeBtn = modal.querySelector('.close-btn');
        if (closeBtn) closeBtn.focus();
    } else {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }
}

function printResume() {
    const iframe = document.getElementById('resumeIframe');
    if (iframe && iframe.contentWindow) {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        toggleModal(false);
        closeMobileMenu();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
        closeMobileMenu();
    }
});
