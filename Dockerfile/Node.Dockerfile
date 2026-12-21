FROM node:24-alpine AS base

# Build the application
FROM base AS builder
WORKDIR /app

COPY ../nextjs-interface .
RUN npm ci 
RUN npm run build

# Serve the application
FROM base AS runtime
WORKDIR /var/www/memoires-info/html

COPY --from=builder /app/out ./out
COPY --from=builder /app/node_modules/ ./node_modules/
COPY --from=builder /app/next.config.mjs .

CMD ["node_modules/.bin/next", "start"]

