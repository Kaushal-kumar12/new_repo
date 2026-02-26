# Wedding Photo Album Web Application

Production-focused full-stack starter for photographers to run secure private wedding galleries with QR sharing, OTP login, role-based dashboards, approvals, and premium viewing experience.

## Folder Structure

```
.
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   ├── utils
│   │   ├── app.js
│   │   └── server.js
│   └── uploads
└── frontend
    ├── src
    │   ├── api
    │   ├── components
    │   ├── contexts
    │   ├── pages
    │   │   ├── admin
    │   │   └── client
    │   ├── router
    │   └── styles
    └── vite + tailwind configs
```

## Backend API Routes

### Auth
- `POST /api/auth/login` -> User ID + password login
- `POST /api/auth/otp/request` -> Send OTP for phone login
- `POST /api/auth/otp/verify` -> Verify OTP and issue JWT
- `POST /api/auth/forgot-password` -> Send reset OTP
- `POST /api/auth/reset-password` -> Reset with OTP
- `GET /api/auth/me` -> Current user profile

### Admin
- `GET /api/admin/stats` -> Analytics counters
- `GET /api/admin/clients` -> Client list + last login
- `POST /api/admin/clients` -> Create new client account, create default album sections, generate QR code
- `PATCH /api/admin/clients/:clientId/toggle-active` -> Enable/disable account
- `PATCH /api/admin/clients/:clientId/reset-password` -> Password reset
- `PATCH /api/admin/photos/:photoId/approve` -> Approve user upload

### Gallery
- `GET /api/gallery/public/:userId` -> Public-facing gallery by client id (only approved photos)
- `GET /api/gallery/shared/:token` -> Expiring shared album
- `GET /api/gallery/my` -> Logged in user gallery
- `POST /api/gallery/upload` -> Upload photos to specific section/subsection
- `PATCH /api/gallery/photos/:photoId/favorite` -> Toggle favorite
- `POST /api/gallery/share-link` -> Generate expiring album share link

## Database Schema

### User
- `name`, `email`, `phone`, `userId`, `password`
- `role` (`admin` or `user`)
- `isApproved`, `isActive`, `lastLoginAt`
- Premium fields: `coupleName`, `favoriteMusicUrl`, `downloadAllowed`, `photoExpiryDate`

### Album
- `user`
- `sections[]` with `subsections[]`
- `qrCodeDataUrl`, `shareToken`, `shareExpiry`

### Photo
- `album`, `owner`, `section`, `subsection`
- `imageUrl`, `cloudinaryPublicId`
- `uploadedBy`, `isApproved`, `isFavorite`, `watermarkApplied`

### OTP
- `phone`, `otp`, `expiry`, `attempts`

## Authentication Flow

1. User logs in with `userId + password` or requests OTP by phone.
2. OTP is sent through Twilio (or logged in dev fallback).
3. On success, backend issues JWT with role payload.
4. Frontend stores JWT and attaches `Authorization: Bearer <token>`.
5. Protected routes enforce account status and role (`adminOnly`).

## Security Controls

- JWT authentication + role authorization.
- Login/OTP rate limiting via `express-rate-limit`.
- Account activation checks on every protected request.
- Photo approval workflow for user uploads.
- Cloudinary private storage integration point for non-public raw URLs.

## UI Coverage

- **Admin dashboard** with stats and client activity table.
- **Client cinematic gallery** with hero banner, smooth transitions, floating section nav, masonry layout, lightbox slideshow.
- Mobile-first Tailwind styles with wedding-friendly white + soft-gold palette.

## OTP Integration Logic

Implemented in `backend/src/services/otpService.js`:
- Generate 6-digit code
- Persist with expiry in Mongo
- Send via Twilio API (`messages.create`)
- Verify + cleanup on success

## QR Code Generation Logic

Implemented in `backend/src/services/qrService.js` and used during client creation:
- Gallery URL is generated with `CLIENT_URL/client/gallery/:userId`
- QR Data URL is generated and stored on album document

## Run Locally

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

