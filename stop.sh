#!/bin/bash

# HumanOS Demo Suite - Stop Script
# Stops any running Next.js development server

echo "Stopping HumanOS Demo Suite..."

# Kill processes on common Next.js ports
for port in 3000 3001 3002 3003; do
    pid=$(lsof -ti:$port 2>/dev/null)
    if [ -n "$pid" ]; then
        echo "Stopping process on port $port (PID: $pid)"
        kill -9 $pid 2>/dev/null
    fi
done

echo "Done."
