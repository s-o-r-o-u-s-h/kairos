FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

RUN addgroup app && adduser -S -G app app

USER app

WORKDIR /app

COPY --chown=app:app package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --chown=app:app packages/backend/package.json ./packages/backend/package.json
COPY --chown=app:app packages/database/package.json ./packages/database/package.json

RUN pnpm install --frozen-lockfile

COPY --chown=app:app . .

# build stage
FROM base AS build-backend

WORKDIR /app

ENV DATABASE_URL="file:/app/packages/backend/data/kairos.db"

RUN pnpm --filter database db:generate

RUN pnpm run build:backend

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
COPY --chown=app:app packages/database/package.json ./packages/database/package.json

RUN pnpm --filter backend --filter database install --prod --frozen-lockfile

COPY --from=build-backend /app/packages/backend/dist ./packages/backend/dist
COPY --from=build-backend /app/packages/database/dist ./packages/database/dist
COPY --from=build-backend /app/packages/database/prisma ./packages/database/prisma/
# Prisma-related files
COPY --from=build-backend /app/packages/database/generated ./packages/database/generated

RUN mkdir -p ./packages/database/data

ENV DATABASE_URL="file:/app/packages/database/data/kairos.db"
ENV PORT=8080
ENV MAX_REQUESTS=100
ENV TIME_WINDOW=60000
ENV HEALTH_MAX_REQUESTS=5
ENV HEALTH_TIME_WINDOW=60000

EXPOSE 8080

WORKDIR /app/packages/database

CMD [ "sh","-c", "pnpx prisma migrate deploy && pnpm -w run start:backend"]