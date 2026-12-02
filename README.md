# ShopEase — MERN E-Commerce Starter

A responsive React + Express + MongoDB e-commerce portfolio project.

## Requirements
- Node.js 20+ and npm
- MongoDB Atlas account or local MongoDB

## Setup

### 1. Backend
```powershell
cd backend
npm install
Copy-Item .env.example .env
```
Edit `backend/.env` and set `MONGO_URI` and a long random `JWT_SECRET`, then:
```powershell
npm run dev
```
Backend runs at http://localhost:5000.

### 2. Frontend
Open a second terminal:
```powershell
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173).

## Included
- Responsive storefront with search, category filtering, sorting
- Product detail modal, cart drawer, quantity controls
- Cart persistence in localStorage
- Express API, MongoDB product model and seed script
- Basic registration/login with HTTP-only JWT cookie
- Admin-only product creation endpoint

## Important
This is a portfolio starter, not a production-ready store. Before real deployment, add CSRF protection, stronger validation, order inventory transactions, payment-provider signature verification, tests, logging, and production secrets management. Never commit `.env` or real API keys.

## Seed demo products
After setting up the backend:
```powershell
npm run seed
```
