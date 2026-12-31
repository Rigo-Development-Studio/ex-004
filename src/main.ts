export function setupLandingPage() {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', (!isHidden).toString());
    });

    // Close mobile menu when clicking nav links
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Modal Signup Logic
  const signupModal = document.getElementById('signup-modal');
  const openModalBtns = document.querySelectorAll('.open-signup-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const cancelModalBtn = document.getElementById('cancel-modal-btn');
  const signupForm = document.getElementById('signup-form') as HTMLFormElement;
  const formSuccess = document.getElementById('form-success');

  const openModal = () => {
    if (signupModal) {
      signupModal.classList.remove('hidden');
      signupModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
      const emailInput = document.getElementById('modal-email') as HTMLInputElement;
      if (emailInput) emailInput.focus();
    }
  };

  const closeModal = () => {
    if (signupModal) {
      signupModal.classList.add('hidden');
      signupModal.classList.remove('flex');
      document.body.style.overflow = '';
      if (signupForm) signupForm.reset();
      if (formSuccess) formSuccess.classList.add('hidden');
      if (signupForm) signupForm.classList.remove('hidden');
    }
  };

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (cancelModalBtn) cancelModalBtn.addEventListener('click', closeModal);

  if (signupModal) {
    signupModal.addEventListener('click', (e) => {
      if (e.target === signupModal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && signupModal && !signupModal.classList.contains('hidden')) {
      closeModal();
    }
  });

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = (document.getElementById('modal-email') as HTMLInputElement)?.value;
      if (emailInput) {
        signupForm.classList.add('hidden');
        if (formSuccess) {
          formSuccess.classList.remove('hidden');
          const userEmailSpan = document.getElementById('user-email-display');
          if (userEmailSpan) userEmailSpan.textContent = emailInput;
        }
      }
    });
  }

  // Hero Email Quick Form
  const heroForm = document.getElementById('hero-newsletter-form') as HTMLFormElement;
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (document.getElementById('hero-email') as HTMLInputElement)?.value;
      if (email) {
        alert(`Thank you! We've sent your access link to ${email}. Check your inbox!`);
        heroForm.reset();
      }
    });
  }

  // FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-toggle');
  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling as HTMLElement;
      const icon = btn.querySelector('.faq-icon') as HTMLElement;
      const expanded = btn.getAttribute('aria-expanded') === 'true';

      btn.setAttribute('aria-expanded', (!expanded).toString());
      if (content) {
        content.classList.toggle('hidden');
      }
      if (icon) {
        icon.style.transform = expanded ? 'rotate(0deg)' : 'rotate(180deg)';
      }
    });
  });

  // Header shadow on scroll
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header?.classList.add('shadow-md', 'bg-white/95', 'backdrop-blur');
    } else {
      header?.classList.remove('shadow-md', 'bg-white/95', 'backdrop-blur');
    }
  });
}
