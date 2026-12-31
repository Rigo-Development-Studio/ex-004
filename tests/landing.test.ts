import { describe, it, expect, beforeEach } from 'vitest';
import { setupLandingPage } from '../src/main';

describe('AuraScale Landing Page Tests', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <header id="site-header">
        <button id="mobile-menu-btn" aria-expanded="false">Menu</button>
        <div id="mobile-menu" class="hidden"></div>
      </header>
      <form id="hero-newsletter-form">
        <input id="hero-email" type="email" value="test@example.com" />
        <button type="submit">Submit</button>
      </form>
      <div id="signup-modal" class="hidden">
        <button id="close-modal-btn">Close</button>
        <button id="cancel-modal-btn">Cancel</button>
        <form id="signup-form">
          <input id="modal-email" type="email" />
          <button type="submit">Submit</button>
        </form>
        <div id="form-success" class="hidden">
          <span id="user-email-display"></span>
        </div>
      </div>
      <button class="open-signup-modal">Get Started</button>
      <button class="faq-toggle" aria-expanded="false">FAQ 1</button>
      <div class="hidden">Answer 1</div>
    `;
    setupLandingPage();
  });

  it('toggles mobile menu on button click', () => {
    const btn = document.getElementById('mobile-menu-btn') as HTMLButtonElement;
    const menu = document.getElementById('mobile-menu') as HTMLElement;
    
    expect(menu.classList.contains('hidden')).toBe(true);
    btn.click();
    expect(menu.classList.contains('hidden')).toBe(false);
    expect(btn.getAttribute('aria-expanded')).toBe('true');
  });

  it('opens and closes signup modal correctly', () => {
    const openBtn = document.querySelector('.open-signup-modal') as HTMLButtonElement;
    const modal = document.getElementById('signup-modal') as HTMLElement;
    const closeBtn = document.getElementById('close-modal-btn') as HTMLButtonElement;

    expect(modal.classList.contains('hidden')).toBe(true);
    openBtn.click();
    expect(modal.classList.contains('hidden')).toBe(false);
    expect(modal.classList.contains('flex')).toBe(true);

    closeBtn.click();
    expect(modal.classList.contains('hidden')).toBe(true);
  });

  it('toggles FAQ accordion sections', () => {
    const faqBtn = document.querySelector('.faq-toggle') as HTMLButtonElement;
    const content = faqBtn.nextElementSibling as HTMLElement;

    expect(content.classList.contains('hidden')).toBe(true);
    faqBtn.click();
    expect(faqBtn.getAttribute('aria-expanded')).toBe('true');
    expect(content.classList.contains('hidden')).toBe(false);
  });

  it('handles signup form submission with success view', () => {
    const openBtn = document.querySelector('.open-signup-modal') as HTMLButtonElement;
    openBtn.click();

    const form = document.getElementById('signup-form') as HTMLFormElement;
    const emailInput = document.getElementById('modal-email') as HTMLInputElement;
    emailInput.value = 'user@test.com';

    form.dispatchEvent(new Event('submit'));

    const successDiv = document.getElementById('form-success') as HTMLElement;
    const displaySpan = document.getElementById('user-email-display') as HTMLElement;

    expect(successDiv.classList.contains('hidden')).toBe(false);
    expect(displaySpan.textContent).toBe('user@test.com');
  });
});
