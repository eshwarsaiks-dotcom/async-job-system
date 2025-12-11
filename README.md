Async Job Processing System

Setup Instructions

Prerequisites

Node.js (v18+ recommended)

npm (v9+)

MongoDB (local instance or connection URI)

Optional: Docker (if running containerized version)

Backend Setup

Navigate to the backend folder:

cd backend


Install dependencies:

npm install


Create a .env file with the following:

PORT=4000
MONGO_URI=mongodb://localhost:27017/async_jobs
SHARED_SECRET=your_secret_key


Start the backend server:

npm run dev


Backend runs at: http://localhost:4000

Frontend Setup

Navigate to the frontend folder:

cd frontend


Install dependencies:

npm install


Start the frontend:

npm start


Frontend runs at: http://localhost:3000

Database

Make sure MongoDB is running locally.

The backend uses the database: async_jobs

To clear all jobs:

cd backend
npx ts-node src/ClearJobs.ts

Mock Worker

The backend includes a simulated worker.
Every job goes through:

PENDING → COMPLETED (after 5 seconds)

This uses an internal setTimeout() to mimic n8n or async AI processing.

Notes

Submit a job through the frontend form

Job List auto-refreshes via polling

/webhook/callback uses a shared secret header for security


Architecture Overview

1. Overall Flow

User submits a prompt from the React frontend

Frontend calls POST /jobs

Backend stores job in MongoDB (status: PENDING)

Mock worker triggers async callback after 5 seconds

Backend updates job to COMPLETED

Frontend polls regularly → status updates automatically

2. Backend Architecture

Node.js + TypeScript

Express.js for routing

Mongoose for typed MongoDB models

Endpoints:

POST /jobs

POST /webhook/callback

Mock Worker using setTimeout()

Shared Secret header for callback authentication

3. Frontend Architecture

React + TypeScript

Features:

Job submission form

Auto-refreshing job list via polling

Error handling for:

Network failures

Hallucinated / invalid JSON responses

4. Database (MongoDB)

Each job stores:

Field	Description
prompt	User’s submitted text
status	PENDING / COMPLETED
result	Mock AI output
createdAt	Timestamp


5. Why This Architecture?

Simple & Scalable — matches real async queue systems (like n8n / Celery / BullMQ)

Loose Coupling — components behave like microservices

Cloud Ready — provided IaC provisions:

Hetzner VM for the app

Azure OpenAI resource

Deployable Anywhere — works with or without Docker