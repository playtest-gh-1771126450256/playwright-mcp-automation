/**
 * Test Script - Optimized Email Sending
 * Uses the ProtonAutomation library with all performance optimizations
 */

const ProtonAutomation = require('./proton-automation');

(async () => {
  const startTime = Date.now();

  try {
    console.log('🚀 Starting optimized email test...\n');

    // Initialize with debug mode off for speed
    const bot = new ProtonAutomation({
      cdpUrl: 'http://localhost:64330',
      debug: false
    });

    // Connect to browser
    await bot.connect();

    // Send test email
    const result = await bot.sendEmail(
      'pam325@cornell.edu',
      'Optimized Playwright Test',
      'This email was sent using the optimized automation library!\n\nPerformance improvements include:\n- Smart waiting (no fixed timeouts)\n- Batched form operations\n- Auto-modal dismissal\n- Fast animations\n- React-aware form filling'
    );

    const totalTime = ((Date.now() - startTime) / 1000).toFixed(1);

    console.log('\n' + '='.repeat(50));
    console.log('📊 PERFORMANCE SUMMARY');
    console.log('='.repeat(50));
    console.log(`Total execution time: ${totalTime}s`);
    console.log(`Email send time: ${result.time}s`);
    console.log(`Previous benchmark: ~180-300s (3-5 minutes)`);
    console.log(`Improvement: ~${Math.round((1 - totalTime/180) * 100)}% faster`);
    console.log('='.repeat(50));

    if (result.success) {
      console.log('\n✅ TEST PASSED - Email sent successfully!');
    } else {
      console.log(`\n❌ TEST FAILED - ${result.error}`);
    }

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    process.exit(1);
  }
})();
