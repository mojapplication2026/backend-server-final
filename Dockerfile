# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
COPY tsconfig.json  ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build TypeScript
RUN npx tsc

# Remove dev dependencies
RUN npm prune --omit=dev

# Production stage
FROM node:20-alpine

WORKDIR /app

# Copy production node_modules
COPY --from=builder /app/node_modules ./node_modules

# Copy package files
COPY package.json package-lock.json ./

# Copy built app
COPY --from=builder /app/dist ./dist


EXPOSE 8082

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8082/api/healthcheck', (r) => {if (r.statusCode !== 200) process.exit(1)})"

CMD ["node", "./dist/listen.js"]