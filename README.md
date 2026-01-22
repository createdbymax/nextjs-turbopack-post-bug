# Next.js 16 Turbopack POST Request Bug

Reproduction for: POST requests from client components never reach API routes in Next.js 16.1.4 with Turbopack.

## Steps

1. `pnpm install`
2. `pnpm dev`
3. Open http://localhost:3000
4. Click "Test POST Request" button
5. Observe: Browser console shows request sent, but server terminal never logs it

## Expected
Server logs: `POST /api/test 200 in XXms`

## Actual
Request hangs indefinitely, never reaches server
