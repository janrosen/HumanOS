#!/bin/bash

# HumanOS Demo Suite - Start Script
# Starts the Next.js development server

cd "$(dirname "$0")"

echo "Starting HumanOS Demo Suite..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    echo ""
fi

# Kill any existing process on port 3000
lsof -ti:3000 | xargs kill -9 2>/dev/null

# Start the dev server
echo "Starting server on http://localhost:3000"
echo "Press Ctrl+C to stop"
echo ""

npm run dev
