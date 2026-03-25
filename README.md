# Events App — Fullstack Technical Test

A fullstack event management application with a REST API backend, a Next.js web interface, and a React Native mobile app built with Expo.

## Project Structure

The project is split into three independent parts, each with its own dependencies and environment configuration.

- backend — REST API built with Node.js and Express, written in TypeScript. Handles authentication, events, and registrations. Connected to a PostgreSQL database hosted on Neon.
- web — Web interface built with Next.js and Tailwind CSS. Allows admins to manage events (create, delete) and view registered clients.
- mobile — Mobile app built with Expo and React Native. Allows clients to browse events, register to them, and manage their account.

## Prerequisites

Make sure you have the following installed:

- Node.js v18+
- npm v9+
- Expo Go app on your phone (for mobile)

## 1. Backend Setup

### Install dependencies

---bash or terminal
cd backend
npm install

### Configure environment

Create a `.env` file in the `backend/` folder:

env
PORT=5000
DATABASE_URL=your_neon_postgresql_connection_string
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

### Run database migrations

---bash
npx ts-node src/db/migrate.ts

### Start the server

---bash
npm run dev

Server runs on `http://localhost:5000`

## 2. Web Setup (Next.js)

### Install dependencies

---bash
cd web
npm install

### Configure environment

Create a `.env.local` file in the `web/` folder:

env
NEXT_PUBLIC_API_URL=<http://localhost:5000/api>

### Start the web app

---bash
npm run dev

Web app runs on `http://localhost:3000`

## 3. Mobile Setup (Expo)

### Install dependencies

---bash
cd mobile
npm install

### Configure environment

Create a `.env` file in the `mobile/` folder:

env
EXPO_PUBLIC_API_URL=http://YOUR_LOCAL_IP:5000/api

> Replace `YOUR_LOCAL_IP` with your machine's local IP address.
> On Windows run `ipconfig` and look for **IPv4 Address**.
> Do NOT use `localhost` — it won't work on a physical device.

### Start the mobile app

--bash
npx expo start

Scan the QR code with **Expo Go** on your phone.
Make sure your phone and computer are on the **same WiFi network**.

## API Endpoints

### Authentication

- `POST /api/auth/signup` — Create a new account. No token needed.
- `POST /api/auth/signin` — Login with email and password. Returns an access token and a refresh token.

### Events

- `GET /api/events` — Fetch the list of all events. Public, no token needed.
- `POST /api/events` — Create a new event. Requires authentication.
- `DELETE /api/events/:id` — Delete an event by ID. Requires authentication.
- `GET /api/events/:id/clients` — Get the list of clients registered to a specific event. Requires authentication.

### Registrations

- `POST /api/registrations/:eventId` — Register the currently logged-in user to an event. Requires authentication.

> Protected routes expect an `Authorization: Bearer <your_access_token>` header with every request.

## Features

### Web

- View all events
- Add a new event (authenticated)
- Delete an event (authenticated)
- View clients registered to an event (authenticated)
- Login / Logout

### Mobile

- View all events list
- View event detail
- Sign Up with auto login
- Sign In / Logout
- Register to an event (authenticated)
- Password show/hide toggle
- Pull to refresh

## Tech Stack

Layer Technology

Backend:Node.js, Express, TypeScript, PostgreSQL (Neon), JWT
Web:Next.js 15, TypeScript, Tailwind CSS  
Mobile:Expo (SDK 54), React Native, Expo Router, TypeScript

## Notes

- The backend must be running before starting the web or mobile app
- JWT access tokens expire after 15 minutes
- The database is hosted on Neon (free tier) — no local PostgreSQL needed
