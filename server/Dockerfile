FROM node:24-alpine AS builder
WORKDIR /src
COPY package*.json ./
RUN npm install
COPY . .

ENV DATABASE_URL="mongodb://localhost:27017/unused"

RUN npx prisma generate
RUN npm run build
# Copy instruction files that tsc doesn't include in dist
RUN mkdir -p dist/src/features/message/instructions && \
    cp src/features/message/instructions/*.txt dist/src/features/message/instructions/

FROM node:24-alpine AS runner
WORKDIR /src
COPY --from=builder /src/node_modules ./node_modules
COPY --from=builder /src/dist ./dist
COPY --from=builder /src/package.json ./
COPY --from=builder /src/prisma ./prisma
COPY --from=builder /src/generated ./generated

EXPOSE 3000

CMD ["node", "dist/server.js"]