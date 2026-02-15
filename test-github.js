/**
 * GitHub Automation Test
 * Demonstrates universal optimization techniques on a different site
 */

const UniversalAutomation = require('./universal-automation');

(async () => {
  const startTime = Date.now();

  try {
    console.log('🚀 Testing universal optimizations on GitHub...\n');

    const bot = new UniversalAutomation({
      cdpUrl: 'http://localhost:64330',
      debug: false
    });

    // Connect (with universal optimizations auto-applied)
    await bot.connect();

    // Navigate to GitHub
    await bot.goto('https://github.com');

    // Search for a repository using batched operation
    console.log('🔍 Searching for repository...');
    await bot.page.click('button[aria-label="Search or jump to…"], [data-target="qbsearch-input.inputButtonText"]');

    // Smart wait for search input
    await bot.smartWait('#query-builder-test', { timeout: 5000 });

    // Use React-aware filling (GitHub is React-based)
    await bot.fillReactInput('#query-builder-test', 'playwright');

    // Wait a moment for results
    await bot.page.waitForTimeout(1000);

    // Press Enter to search
    await bot.page.keyboard.press('Enter');

    // Smart wait for results
    await bot.smartWait('[data-testid="results-list"]', { timeout: 5000 });

    console.log('✅ Search completed successfully!');

    // Get first result
    const firstResult = await bot.page.evaluate(() => {
      const result = document.querySelector('[data-testid="results-list"] a');
      return result ? result.textContent : 'No results found';
    });

    console.log(`📦 First result: ${firstResult}`);

    const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);

    console.log('\n' + '='.repeat(50));
    console.log('📊 PERFORMANCE SUMMARY');
    console.log('='.repeat(50));
    console.log(`Total execution time: ${totalTime}s`);
    console.log('Optimizations used:');
    console.log('  ✅ Animation suppression');
    console.log('  ✅ Smart waiting');
    console.log('  ✅ React-aware form filling');
    console.log('  ✅ Auto-modal dismissal');
    console.log('  ✅ CDP connection reuse');
    console.log('='.repeat(50));
    console.log('\n✅ GitHub automation test PASSED!');
    console.log('🎯 Universal techniques work on completely different site!');

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    process.exit(1);
  }
})();
