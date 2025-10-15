# Blog API (Node.js + Express + MongoDB + Mongoose + JWT)

## Quick setup

1. Copy `.env.example` to `.env` and update values.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start server (dev):
   ```bash
   npm run dev
   ```
4. API endpoints:
   - POST /api/auth/register
   - POST /api/auth/login
   - POST /api/posts        (protected)
   - GET  /api/posts
   - POST /api/comments     (protected)
   - GET  /api/comments/:postId

## Notes
- Authenticated routes require `Authorization: Bearer <token>` header.
