# ─────────────────────────────────────────
# Stage 1: deps — ติดตั้ง dependencies
# ─────────────────────────────────────────
FROM node:20-alpine AS deps
WORKDIR /app

# ติดตั้ง libc สำหรับ native modules (pg, bcrypt ฯลฯ)
RUN apk add --no-cache libc6-compat

COPY package*.json ./
RUN npm ci --frozen-lockfile

# ─────────────────────────────────────────
# Stage 2: builder — compile TypeScript
# ─────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# ─────────────────────────────────────────
# Stage 3: production — minimal runtime
# ─────────────────────────────────────────
FROM node:20-alpine AS production
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# สร้าง non-root user เพื่อความปลอดภัย
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# ติดตั้งเฉพาะ production dependencies
COPY package*.json ./
RUN npm ci --frozen-lockfile --only=production && npm cache clean --force

# คัดลอกเฉพาะ compiled output จาก builder
COPY --from=builder /app/dist ./dist

# เปลี่ยน ownership ให้ non-root user
RUN chown -R appuser:appgroup /app

USER appuser

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/v1/health || exit 1

CMD ["node", "dist/app.js"]