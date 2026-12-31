FROM node:24-alpine AS base

# Shared dependency manifests
FROM base AS manifests
WORKDIR /app

COPY nextjs-interface/package.json \
     nextjs-interface/package-lock.json \
     nextjs-interface/.npmrc \
     ./

# Build the application
FROM manifests AS builder

RUN npm ci --include=dev

COPY nextjs-interface/ ./

RUN npm run build && mkdir -p public

# Install production dependencies
FROM manifests AS production-dependencies
ENV NODE_ENV=production

RUN npm ci --omit=dev

# Serve the application
FROM base AS runtime
WORKDIR /var/www/memoires-info/html
ENV NODE_ENV=production

COPY --from=builder /app/out ./out
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json .
COPY --from=builder /app/next.config.mjs .
COPY --from=production-dependencies /app/node_modules/ ./node_modules/

CMD ["node_modules/.bin/next", "start"]
