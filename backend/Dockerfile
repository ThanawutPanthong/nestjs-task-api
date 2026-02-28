# 1) build stage
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
# prisma client
RUN npx prisma generate
# build nest
RUN npm run build

# 2) run stage
FROM node:20-alpine
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

EXPOSE 3000

# migrate ตอน start (สะดวกสำหรับรีวิว/รันครั้งแรก)
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]