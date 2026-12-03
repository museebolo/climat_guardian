FROM node:24-alpine AS base

# node 20, build the application
FROM base
WORKDIR /app
COPY ../nextjs-interface .
RUN npm ci 
RUN npm run build

# serve the application
FROM base
WORKDIR /var/www/memoires-info/html
COPY --from=1 /app/out ./out
COPY --from=1 /app/node_modules/ ./node_modules/
COPY --from=1 /app/next.config.mjs .
CMD ["node_modules/.bin/next", "start"]

