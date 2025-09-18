FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

RUN mkdir -p data && chmod 777 data

EXPOSE 3000

ENV NODE_ENV=production
ENV DB_STORAGE=/app/data/database.sqlite
ENV PORT=3000

RUN addgroup -g 1001 -S nodejs
RUN adduser -S apibenefits -u 1001

RUN chown -R apibenefits:nodejs /app
USER apibenefits

CMD ["node", "src/index.js"]
