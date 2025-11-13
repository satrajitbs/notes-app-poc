#!/bin/bash

# Notes App Startup Script
# This script ensures you're using the correct Node version from nvm

echo "🔧 Setting up environment..."
echo ""

# Load nvm and use Node v24.11.0
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm use 24.11.0

echo ""
echo "✅ Node version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Navigate to project directory
cd /Users/sbasu/workspace/mobile_notes/NotesApp

echo "📱 Starting Notes App..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Start the app
npm start
