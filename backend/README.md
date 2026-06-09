# Household Services Backend

Production-ready backend for the Household Services marketplace.

## Features

- Node.js + Express + TypeScript
- MongoDB Atlas + Mongoose
- JWT authentication + roles
- Cloudinary image uploads
- Razorpay payment integration
- Socket.io booking updates
- Swagger API documentation
- Rate limiting, Helmet, CORS, logging
- Docker and Docker Compose support

## Setup

1. Copy `.env.example` to `.env`.
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Start development:
   ```bash
   npm run dev
   ```
4. Build and run production:
   ```bash
   npm run build
   npm start
   ```
5. Seed sample data:
   ```bash
   npm run seed
   ```

## Docker

```bash
docker compose up --build
```

## API Docs

- Swagger: `http://localhost:5000/api/docs`

## Notes

- Use MongoDB Atlas connection string in `.env`.
- Configure Cloudinary, Razorpay, and SMTP credentials.
