/**
 * Proton Mail Automation Library
 * Optimized for speed and reliability
 *
 * Usage:
 *   const ProtonAutomation = require('./proton-automation');
 *   const bot = new ProtonAutomation();
 *   await bot.connect();
 *   await bot.sendEmail('recipient@email.com', 'Subject', 'Body');
 */

const { chromium } = require('playwright');

// Optimized selector map - update these if Proton changes their UI
const SELECTORS = {
  signup: {
    username: '#username',
    password: 'input[type="password"]',
    submitStep1: 'button:has-text("Create free account now")',
    submitStep2: 'button:has-text("Get started")'
  },
  login: {
    username: '#username',
    password: '#password',
    submit: 'button[type="submit"]'
  },
  mail: {
    compose: '[data-testid="sidebar:compose"]',
    recipient: 'input[id*="to"]',
    subject: 'input[id*="subject"]',
    body: '[contenteditable="true"]',
    send: 'button:has-text("Send")',
    sentConfirmation: 'text=Message sent'
  }
};

class ProtonAutomation {
  constructor(options = {}) {
    this.cdpUrl = options.cdpUrl || 'http://localhost:64330';
    this.debug = options.debug || false;
    this.selectors = SELECTORS;
    this.browser = null;
    this.page = null;
  }

  /**
   * Connect to existing Playwright browser via CDP
   */
  async connect() {
    console.log('🔌 Connecting to browser...');
    this.browser = await chromium.connectOverCDP(this.cdpUrl);
    const contexts = this.browser.contexts();
    this.page = contexts[0]?.pages()[0];

    if (!this.page) {
      throw new Error('No page found. Browser may not be running.');
    }

    await this.setupOptimizations();
    console.log('✅ Connected and optimized!');
  }

  /**
   * Set up performance optimizations
   */
  async setupOptimizations() {
    // 1. Auto-dismiss modals
    await this.page.addInitScript(() => {
      // Kill modals automatically
      setInterval(() => {
        const modals = document.querySelectorAll('.modal-two, [role="dialog"]');
        modals.forEach(modal => {
          const closeBtn = modal.querySelector('button:has-text("Let"), button[aria-label*="Close"]');
          if (closeBtn) closeBtn.click();
          else modal.remove();
        });
      }, 500);
    });

    // 2. Speed up animations
    await this.page.addInitScript(() => {
      const style = document.createElement('style');
      style.textContent = `
        *, *::before, *::after {
          animation-duration: 0.001s !important;
          transition-duration: 0.001s !important;
        }
      `;
      document.head.appendChild(style);
    });

    console.log('⚡ Optimizations applied (modal killer, fast animations)');
  }

  /**
   * React-aware form filling (bypasses validation)
   */
  async fillInput(selector, value) {
    await this.page.evaluate(({ sel, val }) => {
      const input = document.querySelector(sel);
      if (!input) throw new Error(`Input not found: ${sel}`);

      // Use React's native setter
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
   * Smart wait - waits for condition, not fixed time
   */
  async smartWait(selector, options = {}) {
    const timeout = options.timeout || 5000;
    try {
      await this.page.waitForSelector(selector, {
        state: 'visible',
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
   * Send email (optimized)
   */
  async sendEmail(to, subject, body) {
    const startTime = Date.now();
    console.log(`\n📧 Sending email to ${to}...`);

    try {
      // Step 1: Open compose (wait smartly)
      console.log('  → Opening compose window...');
      await this.page.click(this.selectors.mail.compose);
      await this.smartWait(this.selectors.mail.recipient);

      // Step 2: Fill all fields in ONE batch operation
      console.log('  → Filling form fields...');
      await this.page.evaluate(({ to, subject, body }) => {
        const setter = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          'value'
        ).set;

        // Recipient
        const toInput = document.querySelector('input[id*="to"]');
        if (toInput) {
          setter.call(toInput, to);
          toInput.dispatchEvent(new Event('input', { bubbles: true }));
          // Trigger Enter to confirm recipient
          toInput.dispatchEvent(new KeyboardEvent('keydown', {
            key: 'Enter',
            code: 'Enter',
            keyCode: 13,
            bubbles: true
          }));
        }

        // Subject
        const subjInput = document.querySelector('input[id*="subject"]');
        if (subjInput) {
          setter.call(subjInput, subject);
          subjInput.dispatchEvent(new Event('input', { bubbles: true }));
        }

        // Body
        const editor = document.querySelector('[contenteditable="true"]');
        if (editor) {
          editor.focus();
          editor.innerHTML = body.replace(/\n/g, '<br>');
          editor.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }, { to, subject, body });

      // Small wait for form to stabilize
      await this.page.waitForTimeout(1000);

      // Step 3: Send
      console.log('  → Sending...');
      await this.page.click(this.selectors.mail.send);

      // Step 4: Wait for confirmation
      await this.smartWait(this.selectors.mail.sentConfirmation, { timeout: 10000 });

      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`✅ Email sent successfully in ${elapsed}s!`);

      return { success: true, time: elapsed };

    } catch (error) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.error(`❌ Failed after ${elapsed}s: ${error.message}`);

      if (this.debug) {
        await this.page.screenshot({ path: `error-${Date.now()}.png` });
      }

      return { success: false, error: error.message, time: elapsed };
    }
  }

  /**
   * Create account (optimized)
   */
  async createAccount(username, password) {
    const startTime = Date.now();
    console.log(`\n🎯 Creating account: ${username}@proton.me...`);

    try {
      // Navigate
      await this.page.goto('https://account.proton.me/start', {
        waitUntil: 'domcontentloaded'
      });

      // Fill username
      console.log('  → Filling username...');
      await this.fillInput(this.selectors.signup.username, username);

      // Submit step 1
      await this.page.click(this.selectors.signup.submitStep1);
      await this.smartWait(this.selectors.signup.password);

      // Fill passwords
      console.log('  → Setting password...');
      const passwordInputs = await this.page.locator('input[type="password"]').all();
      for (const input of passwordInputs) {
        await input.fill(password);
      }

      // Submit step 2
      await this.page.click(this.selectors.signup.submitStep2);

      // Wait for success (account dashboard or welcome)
      await this.page.waitForURL(/account\.proton\.me/, { timeout: 30000 });

      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`✅ Account created in ${elapsed}s!`);

      return { success: true, time: elapsed };

    } catch (error) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.error(`❌ Failed after ${elapsed}s: ${error.message}`);
      return { success: false, error: error.message, time: elapsed };
    }
  }

  /**
   * Take screenshot (only if debug enabled)
   */
  async screenshot(name) {
    if (this.debug) {
      await this.page.screenshot({ path: `${name}-${Date.now()}.png` });
    }
  }
}

module.exports = ProtonAutomation;
