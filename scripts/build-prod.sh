#!/bin/bash

set -e # Exit immediately if any command fails

# Validate environment
if [ -z "$NODE_ENV" ]; then
  export NODE_ENV=production
fi

# Build client
echo "🚀 Building client..."
cd client
npm ci --only=production
npm run build
cd ..

# Build server 
echo "🚀 Building server..."
cd server
npm ci --only=production
npm run build
cd ..

# Copy client build to server public folder
echo "📦 Copying client build to server..."
rm -rf server/public
mkdir -p server/public
cp -r client/dist/* server/public/

# Clean up
echo "🧹 Pruning dev dependencies..."
cd client && npm prune --production
cd ../server && npm prune --production
cd ..

echo "✅ Production build complete!"
