# Search AI - Text-to-Filter UI

A full-stack application that uses Google's Gemini AI to parse natural language queries into strict filter objects, instantly filtering a robust product catalog.

## Local Development Setup

### 1. Backend
```sh
cd backend
npm install
# Important: Create a .env file and add your GEMINI_API_KEY
# GEMINI_API_KEY=AIzaSy...
npm run dev
```

### 2. Frontend
```sh
cd frontend
npm install
npm run dev
```
The App runs on exactly `http://localhost:5173`.

---

## Deployment Instructions (Vercel)

This application can be deployed instantly to Vercel. Because the frontend and backend are completely decoupled, it's best to deploy them as two separate Vercel projects from this single GitHub repository.

### Step 1: Deploy Backend
1. Push this repository to your GitHub account.
2. Go to your Vercel Dashboard -> Add New Project -> Import your Github Repo.
3. In the Configuration screen:
   - **Framework Preset**: Other
   - **Root Directory**: Click `Edit` and select `backend`
   - **Environment Variables**: Add `GEMINI_API_KEY` and paste your Google AI key here.
4. Click **Deploy**. Vercel will automatically read the `vercel.json` file inside the backend folder and turn `server.js` into a serverless API function!
5. *Copy the generated URL (e.g., `https://my-backend-app.vercel.app`)*.

### Step 2: Deploy Frontend
1. Go back to your Vercel Dashboard -> Add New Project -> Import the exact same Github Repo again.
2. In the Configuration screen:
   - **Framework Preset**: Vite
   - **Root Directory**: Click `Edit` and select `frontend`
   - **Environment Variables**: Add a new variable called `VITE_API_URL` and paste your compiled Backend URL from Step 1 (make sure not to include a trailing slash, e.g. `https://my-backend-app.vercel.app`).
3. Click **Deploy**.
4. You are live! Visit your frontend URL to use the AI-powered search tool!
