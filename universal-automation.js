/**
 * Universal Web Automation Library
 * Uses optimization patterns that work on ANY website
 */

const { chromium } = require('playwright');

class UniversalAutomation {
  constructor(options = {}) {
    this.cdpUrl = options.cdpUrl || 'http://localhost:64330';
    this.debug = options.debug || false;
    this.browser = null;
    this.page = null;
  }

  /**
   * Connect to existing browser via CDP
   * UNIVERSAL: Works with any website
   */
  async connect() {
    console.log('🔌 Connecting to browser...');
    this.browser = await chromium.connectOverCDP(this.cdpUrl);
    const contexts = this.browser.contexts();
    this.page = contexts[0]?.pages()[0];

    if (!this.page) {
      throw new Error('No page found. Browser may not be running.');
    }

    await this.applyUniversalOptimizations();
    console.log('✅ Connected with universal optimizations!');
  }

  /**
   * Apply optimizations that work on ANY website
   */
  async applyUniversalOptimizations() {
    // 1. Auto-dismiss modals (universal)
    await this.page.addInitScript(() => {
      setInterval(() => {
        // Common modal selectors across most websites
        const modals = document.querySelectorAll(
          '[role="dialog"], [role="alertdialog"], .modal, .popup, .overlay'
        );
        modals.forEach(modal => {
          // Try to find and click close button
          const closeBtn = modal.querySelector(
            'button[aria-label*="close" i], button[aria-label*="dismiss" i], .close, [data-dismiss="modal"]'
          );
          if (closeBtn) closeBtn.click();
        });
      }, 500);
    });

    // 2. Speed up ALL animations (100% universal)
    await this.page.addInitScript(() => {
      const style = document.createElement('style');
      style.textContent = `
        *, *::before, *::after {
          animation-duration: 0.001s !important;
          transition-duration: 0.001s !important;
          animation-delay: 0s !important;
          transition-delay: 0s !important;
        }
      `;
      document.head.appendChild(style);
    });

    console.log('⚡ Universal optimizations applied (modal killer, instant animations)');
  }

  /**
   * React-aware form filling
   * UNIVERSAL: Works on any React site (GitHub, Facebook, Airbnb, etc.)
   */
  async fillReactInput(selector, value) {
    await this.page.evaluate(({ sel, val }) => {
      const input = document.querySelector(sel);
      if (!input) throw new Error(`Input not found: ${sel}`);

      // Use native setter to bypass React validation
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
      ).set;

      nativeInputValueSetter.call(input, val);

      // Trigger React events
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.focus();
    }, { sel: selector, val: value });
  }

  /**
   * Smart waiting (universal)
   * Waits for condition, not fixed time
   */
  async smartWait(selector, options = {}) {
    const timeout = options.timeout || 5000;
    try {
      await this.page.waitForSelector(selector, {
        state: options.state || 'visible',
        timeout
      });
    } catch (e) {
      if (this.debug) {
        await this.page.screenshot({ path: `error-${Date.now()}.png` });
      }
      throw new Error(`Element not found: ${selector}`);
    }
  }

  /**
   * Navigate with optimizations
   */
  async goto(url) {
    console.log(`🌐 Navigating to ${url}...`);
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded'  // Faster than 'load'
    });
  }

  /**
   * Take screenshot (debug)
   */
  async screenshot(name) {
    if (this.debug) {
      await this.page.screenshot({ path: `${name}-${Date.now()}.png` });
    }
  }
}

module.exports = UniversalAutomation;
