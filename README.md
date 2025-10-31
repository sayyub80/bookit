
BookIt: Experiences & Slots
BookIt is a modern, full-stack web application that allows users to browse travel experiences, check real-time slot availability, and complete a full booking flow. This project was built to demonstrate a complete end-to-end full-stack workflow using Next.js, TypeScript, and MongoDB.

Live Demo URL: https://your-hosted-link.com 

GitHub Repo: https://github.com/sayyub80/bookit 

🚀 Features
Modern UI/UX: A clean, attractive, and responsive interface built with TailwindCSS, featuring smooth animations with Framer Motion.

Dynamic Experience Grid: Browse all available experiences, with a live search and category filter.

Shimmer Loading UI: Replaces generic spinners with content-aware skeleton loaders for a faster, more professional feel.

Real-time Availability: Select a date and see available time slots. Sold-out and "spots left" indicators are shown in real-time.

Atomic Bookings: The backend API uses atomic operations in MongoDB to update slot availability, preventing double-bookings and race conditions.

Promo Code Validation: A dedicated API endpoint (/api/promo/validate) validates promo codes (e.g., SAVE10, FLAT100) and applies discounts.

Attractive Modals: Replaces native browser alert() with a beautiful, animated modal for promo code confirmations.

Full Booking Flow: A seamless, multi-step user flow: Home -> Details -> Checkout -> Confirmation.

🛠 Tech Stack
Frontend
Framework: Next.js (App Router)

Language: TypeScript

Styling: TailwindCSS

Animation: Framer Motion

Validation: Zod (used in forms)

Backend
Framework: Next.js (API Routes)

Database: MongoDB (via MongoDB Atlas)

ODM: Mongoose

Validation: Zod (used in API routes)

⚙️ Getting Started
Follow these instructions to get a copy of the project up and running on your local machine for development and testing.

1. Prerequisites
You must have the following installed:

Node.js (v18 or later recommended)

npm or yarn

A MongoDB Atlas account (or a local MongoDB server)

2. Clone the Repository
Bash

git clone https://github.com/sayyub80/bookit.git
cd bookit
3. Install Dependencies
Install all the required packages.

Bash

npm install
(This will also install dev dependencies like tsx for the seed script).

4. Set Up Environment Variables
Create a file named .env.local in the root of the project. Copy the contents of your existing .env.local file (or the example below) and add your MongoDB connection string.

n/.env.local

Code snippet

MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/bookit?retryWrites=true&w=majority
Replace <username>, <password>, and <cluster-url> with your own credentials from MongoDB Atlas.

bookit is the recommended database name.

5. Seed the Database
The application is empty without data. Run the seed script to populate your database with the sample experiences.

Bash

npm run seed
This command uses tsx to execute the n/scripts/seedDatabase.ts file, which will:

Connect to your database.

Clear any old experiences.

Insert 8 sample experiences with future-dated, bookable slots.

6. Run the Development Server
You're all set! Run the server to start the application.

Bash

npm run dev
Open http://localhost:3000 in your browser to see the application.

🔐 API Endpoints
GET /api/experiences: Fetches all experiences.

GET /api/experiences/:id: Fetches a single experience by its ID.

POST /api/promo/validate: Validates a promo code and returns the discount amount.

POST /api/bookings: Creates a new booking. Includes atomic logic to decrement the available spots.