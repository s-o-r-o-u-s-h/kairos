FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

RUN addgroup app && adduser -S -G app app

USER app

WORKDIR /app

COPY --chown=app:app package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --chown=app:app packages/backend/package.json ./packages/backend/package.json

RUN pnpm install --frozen-lockfile

COPY --chown=app:app . .

# build stage
FROM base AS build-backend

WORKDIR /app/packages/backend

ENV DATABASE_URL="file:/app/packages/backend/data/kairos.db"

RUN pnpm prisma generate
RUN pnpm run build

# production stage
FROM node:22-alpine AS production
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

RUN addgroup app && adduser -S -G app app

USER app

WORKDIR /app

COPY --chown=app:app package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --chown=app:app packages/backend/package.json ./packages/backend/package.json

RUN pnpm install --filter backend --prod --frozen-lockfile

COPY --from=build-backend /app/packages/backend/dist ./packages/backend
COPY --from=build-backend /app/packages/backend/prisma ./packages/backend/prisma/
# Prisma-related files
COPY --from=build-backend /app/packages/backend/generated ./packages/backend/generated

RUN mkdir -p ./packages/backend/data

ENV DATABASE_URL="file:/app/packages/backend/data/kairos.db"
ENV PORT=8080
ENV MAX_REQUESTS=100
ENV TIME_WINDOW=60000
ENV HEALTH_MAX_REQUESTS=5
ENV HEALTH_TIME_WINDOW=60000

EXPOSE 8080

WORKDIR /app/packages/backend

CMD [ "sh","-c", "pnpx prisma migrate deploy && node src/index.js"]