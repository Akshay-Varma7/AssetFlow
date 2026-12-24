 The bug we caught

  Your old check looked for err.code === '23505' (raw pg's error shape). Prisma 8 (@prisma/orm-target-postgres) actually
  wraps pg errors into two classes from @prisma/orm-family-sql/errors:

  • SqlQueryError — puts the Postgres code on err.sqlState (not err.code), plus detail, constraint, table, column.
  • SqlConnectionError — for dropped connections, pool timeouts, or unreachable DB.

  So err.code === '23505' wouldn't have matched Prisma 8 errors at runtime. Using SqlQueryError.is(err) and
  SqlConnectionError.is(err) fixes that cleanly.

  How to decide what to handle (without memorizing codes)

  Don't memorize error codes — trace the layers a request passes through in your app:

  1. Express safety guard (res.headersSent) — if headers were already sent, delegate to Express's default handler instead of
  crashing with ERR_HTTP_HEADERS_SENT.
  2. Your own rules (ApiError) — intentional errors you throw in code (400, 401, 403, 404, 409).
  3. Middleware before your routes (express.json()) — what can fail when parsing HTTP input?
      • Malformed JSON (entity.parse.failed → 400)
      • Body too large (entity.too.large → 413)
  4. Your own schema (backend/src/prisma/contract.prisma) — every kind of constraint tells you which DB errors can happen:
      • @unique (username, email, department_name, headId, Category.name, Resource.name) → 23505 → 409
      • @relation foreign keys (categoryId, headId, parent_deptId, assetId, etc.) → 23503 → 409 when err.detail says "still
      referenced", 400 when the referenced ID doesn't exist
      • Non-optional columns (especially since /asset, /category, /department, /person don't have Zod middleware yet) → 23502
      → 400
      • Check constraints → 23514 → 400
      • Typed columns (Int, enums, DateTime) → wrong format (22P02) or number overflow (22003) → 400
  5. Infrastructure (SqlConnectionError) — DB down or connection reset isn't a client error or a code bug → log it and return
  503.
  6. Fallback (unexpected bugs) — console.error(err) on the server, return a generic 500 { message: 'Internal server error',
  isOperational: false } so raw internal/SQL messages don't leak to the client.
