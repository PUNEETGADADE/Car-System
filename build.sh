#!/bin/bash
# Build script for Render

echo "Installing dependencies..."
npm install

echo "Building React app..."
npm run render-build

echo "Build completed!"