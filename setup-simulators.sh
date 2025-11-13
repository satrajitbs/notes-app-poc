#!/bin/bash

# Notes App - Simulator Setup Helper
# This script helps you set up iOS and Android simulators/emulators

echo "📱 Notes App - Simulator Setup Helper"
echo "======================================"
echo ""

# Check if we're on macOS
if [[ "$OSTYPE" != "darwin"* ]]; then
    echo "⚠️  iOS Simulator is only available on macOS"
    echo "✅ You can still use Android Emulator or Expo Go on your phone"
    echo ""
fi

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

echo "🔍 Checking installed tools..."
echo ""

# Check Node.js
if command_exists node; then
    NODE_VERSION=$(node -v)
    echo "✅ Node.js: $NODE_VERSION"
else
    echo "❌ Node.js not found. Please install from https://nodejs.org/"
fi

# Check npm
if command_exists npm; then
    NPM_VERSION=$(npm -v)
    echo "✅ npm: $NPM_VERSION"
fi

# Check Expo CLI
if command_exists expo; then
    echo "✅ Expo CLI: Installed"
else
    echo "⚠️  Expo CLI not globally installed"
    echo "   Install with: npm install -g expo-cli"
fi

# Check Xcode (macOS only)
if [[ "$OSTYPE" == "darwin"* ]]; then
    if command_exists xcodebuild; then
        XCODE_VERSION=$(xcodebuild -version | head -n 1)
        echo "✅ Xcode: $XCODE_VERSION"
    else
        echo "❌ Xcode not found"
        echo "   Install from Mac App Store: https://apps.apple.com/app/xcode/id497799835"
    fi
fi

# Check Android Studio / Android SDK
if [ -d "$HOME/Library/Android/sdk" ]; then
    echo "✅ Android SDK: Found at ~/Library/Android/sdk"
elif [ -d "$ANDROID_HOME" ]; then
    echo "✅ Android SDK: Found at $ANDROID_HOME"
else
    echo "❌ Android SDK not found"
    echo "   Install Android Studio: https://developer.android.com/studio"
fi

echo ""
echo "📋 Setup Instructions:"
echo "====================="
echo ""

if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🍎 iOS Simulator Setup:"
    echo "1. Install Xcode from Mac App Store"
    echo "2. Run: xcode-select --install"
    echo "3. Open Xcode and accept license"
    echo "4. Run: npm run ios"
    echo ""
fi

echo "🤖 Android Emulator Setup:"
echo "1. Install Android Studio"
echo "2. Open Android Studio → More Actions → Virtual Device Manager"
echo "3. Create a new device (e.g., Pixel 5)"
echo "4. Start the emulator"
echo "5. Run: npm run android"
echo ""

echo "📱 Easiest Option - Use Your Phone:"
echo "1. Install 'Expo Go' from App Store/Play Store"
echo "2. Run: npm start"
echo "3. Scan the QR code with Expo Go (Android) or Camera app (iOS)"
echo ""

echo "🚀 Quick Start:"
echo "==============="
echo "cd /Users/sbasu/workspace/mobile_notes/NotesApp"
echo "npm start"
echo ""
echo "Then press:"
echo "  'i' for iOS simulator"
echo "  'a' for Android emulator"
echo "  Or scan QR code with your phone!"
echo ""
