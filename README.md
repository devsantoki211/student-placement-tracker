# Student Placement Tracker

A full-stack web application designed to track and manage student placement details, company relationships, and recruitment interviews. The project uses a unified architecture where the Express backend directly serves the static frontend client.

## ?? Features
- **Student Management**: Track placement statuses and profiles.
- **Interview Scheduling**: Monitor ongoing and upcoming interview pipelines.
- **Company Relations**: Manage company data and recruitment criteria.
- **Unified Deployment**: Production-ready setup serving static frontend files from a single Express server.

## ??? Tech Stack
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (via Mongoose)
- **Frontend**: Single Page Application (HTML/JavaScript served via Express)

## ?? Project Architecture & API Routes
The backend coordinates data models and routes requests through the following API endpoints:
- `GET /api/students` - Handles student profile records.
- `GET /api/interviews` - Handles interview tracking and scheduling.
- `GET /api/companies` - Handles data management for hiring companies.
- `GET /*` - Falls back to serving the frontend interface (`index.html`).

## ?? Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file in the root directory and define your configurations:
   ```text
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```

3. **Launch Server**:
   ```bash
   node server.js
   ```
