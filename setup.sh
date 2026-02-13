#!/bin/bash
# Setup script for Playwright MCP on Mac Mini
# Run this once on your Mac Mini to install everything needed.

set -e

echo "=== Playwright MCP Setup for Mac Mini ==="

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed."
    echo "Install it with: brew install node"
    exit 1
fi

echo "Node.js version: $(node --version)"
echo "npm version: $(npm --version)"

# Install project dependencies
echo ""
echo "Installing project dependencies..."
npm install

# Install Chromium browser for Playwright
echo ""
echo "Installing Chromium browser via Playwright..."
npx playwright install chromium

echo ""
echo "=== Setup complete ==="
echo ""
echo "To use Playwright MCP with Claude Code:"
echo "  1. Open Claude Code in this project directory"
echo "  2. The MCP server is configured in .claude/mcp.json"
echo "  3. Claude Code will automatically connect to the Playwright MCP server"
echo "  4. Ask Claude to interact with websites using the browser tools"
