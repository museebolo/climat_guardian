FROM node:24-alpine

WORKDIR /var/www/memoires-info/html/

ENTRYPOINT ["npm", "run", "dev"]

