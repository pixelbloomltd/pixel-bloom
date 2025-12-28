# Use Node.js 22 as the base image
FROM node:22-alpine AS base

# Install pnpm globally
RUN npm install -g pnpm@10.4.1

# Set working directory
WORKDIR /app

# Copy all files needed for installation
COPY package.json pnpm-lock.yaml ./
COPY patches ./patches
COPY client ./client
COPY server ./server
COPY shared ./shared

# Install all dependencies
RUN pnpm install --no-frozen-lockfile

# Copy remaining files
COPY tsconfig.json tsconfig.node.json vite.config.ts ./
COPY components.json drizzle.config.ts ./

# Build the application (frontend + backend)
RUN pnpm run build

# Production stage
FROM node:22-alpine

# Install pnpm
RUN npm install -g pnpm@10.4.1

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./
COPY patches ./patches

# Copy node_modules from build stage
COPY --from=base /app/node_modules ./node_modules

# Copy built files from build stage
COPY --from=base /app/dist ./dist

# Copy source files needed at runtime
COPY server ./server
COPY shared ./shared

# Expose port
EXPOSE 3000

# Set environment to production
ENV NODE_ENV=production
ENV PORT=3000

# Start the server
CMD ["node", "dist/index.js"]
