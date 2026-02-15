# Playtest - Playwright MCP Project

## Project Overview
This is a Playwright MCP setup for browser automation with Claude Code on Mac Mini.

## Setup Status
- ✅ GitHub CLI installed and authenticated (user: philmercadante)
- ✅ Repository cloned from https://github.com/philmercadante/Playtest
- ✅ Playwright MCP installed (@playwright/mcp v0.0.28)
- ✅ Chromium browser downloaded and ready
- ✅ MCP server configured in `.claude/mcp.json`

## How It Works
The MCP server is configured to run automatically when Claude Code starts in this directory. The configuration in `.claude/mcp.json` launches the Playwright MCP server via:
```
npx @playwright/mcp@0.0.28
```

## Testing Plan
User wants to test Playwright MCP with:
1. Navigate to wowhead.com
2. Take screenshots (save to appropriate directory)
3. Search for "Obsidian Edged Blade"
4. Extract and present item stats data

## Web Automation Performance Standards

### CRITICAL: Always Use Optimized Automation
When performing ANY browser automation task, ALWAYS apply these performance optimizations:

**Required Techniques (use on EVERY site):**
1. ✅ **Animation Suppression** - Inject CSS to set all animations to 0.001s
2. ✅ **Smart Waiting** - Use `waitForSelector()` instead of `waitForTimeout()`
3. ✅ **CDP Connection Reuse** - Connect to existing browser via `chromium.connectOverCDP()`
4. ✅ **Auto-Modal Dismissal** - Add init script to remove blocking dialogs
5. ✅ **Batched Operations** - Execute multiple DOM changes in single `page.evaluate()`

**For React-based sites (GitHub, Facebook, Airbnb, etc.):**
6. ✅ **React-Aware Form Filling** - Use native property setters to bypass validation

**Implementation:**
- For Proton Mail: Use `/Users/main/playtest/proton-automation.js`
- For any other site: Use `/Users/main/playtest/universal-automation.js`
- Both libraries auto-apply optimizations on `connect()`

**Performance Target:**
- Simple operations (search, form fill): < 5 seconds
- Complex workflows (email send, multi-step): < 10 seconds

**Default Behavior:**
- When asked to automate ANY website, automatically use the universal optimization library
- Only write custom scripts if the task requires site-specific business logic
- Always measure and report execution time

## Note
One high severity npm vulnerability exists. Can be addressed with `npm audit fix --force` if needed.
