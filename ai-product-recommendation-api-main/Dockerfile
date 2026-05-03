# Build Stage
FROM node:18-alpine AS builder

# Install system dependencies needed for Prisma on Alpine
RUN apk add --no-cache libc6-compat openssl

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
COPY prisma ./prisma/

RUN npm install

# Copy source code and build the application
COPY . .
RUN npx prisma generate
RUN npm run build

# Production Stage
FROM node:18-alpine

# Install system dependencies in production image too
RUN apk add --no-cache libc6-compat openssl

WORKDIR /app

# Copy only necessary files from the build stage
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma/

# Expose the application port
EXPOSE 3000

# Combined command: Sync DB schema and then start the server
CMD ["sh", "-c", "npx prisma db push && npm run start:prod"]
