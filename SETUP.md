# AlgoMate Setup Guide

This guide will help you set up AlgoMate with Supabase for database and authentication.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Supabase account (free tier available)

## 1. Supabase Setup

### Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Fill in project details:
   - **Name**: `algomate` (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your location
5. Click "Create new project"
6. Wait for the project to be created (2-3 minutes)

### Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://abcdefghijklmnop.supabase.co`)
   - **anon public key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)
   - **service_role secret key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

### Step 3: Set Up Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy the entire contents of `database/schema.sql` and paste it into the editor
4. Click "Run" to execute the schema
5. Verify tables were created by going to **Table Editor**

### Step 4: Configure Authentication

1. Go to **Authentication** → **Settings**
2. Under **Site URL**, add: `http://localhost:3000`
3. Under **Redirect URLs**, add: `http://localhost:3000/**`
4. Enable **Email confirmations** if desired (optional for development)

## 2. Environment Configuration

### Frontend Environment Variables

1. In the `frontend` folder, copy `.env.example` to `.env`:
   ```bash
   cd frontend
   cp .env.example .env
   ```

2. Edit `frontend/.env` with your Supabase credentials:
   ```env
   REACT_APP_SUPABASE_URL=https://your-project.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   REACT_APP_API_URL=http://localhost:5000/api
   ```

### Backend Environment Variables

1. In the `backend` folder, copy `.env.example` to `.env`:
   ```bash
   cd backend
   cp .env.example .env
   ```

2. Edit `backend/.env` with your Supabase credentials:
   ```env
   PORT=5000
   NODE_ENV=development
   
   # Supabase Configuration
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your_supabase_anon_key_here
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
   
   # OpenAI API Configuration (optional for now)
   OPENAI_API_KEY=your_openai_api_key_here
   
   # Judge0 API Configuration (optional for now)
   JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
   JUDGE0_API_KEY=your_rapidapi_key_here
   ```

## 3. Install Dependencies

### Install Root Dependencies
```bash
npm install
```

### Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

### Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

## 4. Start the Application

### Option 1: Start Both Frontend and Backend Together
```bash
npm run dev
```

### Option 2: Start Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## 5. Test the Setup

1. Open your browser and go to `http://localhost:3000`
2. You should see the AlgoMate homepage
3. Click "Get Started" to register a new account
4. Fill in the registration form and submit
5. Check your Supabase dashboard → **Authentication** → **Users** to see the new user
6. Login with your credentials
7. You should be redirected to the dashboard

## 6. Verify Database Connection

1. In your Supabase dashboard, go to **Table Editor**
2. Check the `profiles` table - you should see your user profile
3. The backend console should show "Supabase connected successfully"

## 7. Optional: Add Sample Data

You can add sample topics and problems through the Supabase dashboard:

### Add Sample Topics
1. Go to **Table Editor** → **topics**
2. Click "Insert" → "Insert row"
3. Add sample data:
   ```json
   {
     "title": "Arrays & Strings",
     "slug": "arrays-strings",
     "description": "Master fundamental data structures",
     "difficulty": "beginner",
     "estimated_time": 120,
     "order_index": 1
   }
   ```

### Add Sample Problems
1. Go to **Table Editor** → **problems**
2. Add sample problems linked to topics

## Troubleshooting

### Common Issues

**1. "Invalid API key" Error**
- Double-check your Supabase URL and keys
- Make sure you're using the correct anon key for frontend and service role key for backend

**2. "CORS Error"**
- Verify your Site URL and Redirect URLs in Supabase Auth settings
- Make sure you're running frontend on `http://localhost:3000`

**3. "Database Connection Error"**
- Check if your database schema was properly executed
- Verify your service role key has the correct permissions

**4. "Authentication Not Working"**
- Check if email confirmations are enabled (disable for development)
- Verify your redirect URLs are correct

### Getting Help

- Check the browser console for error messages
- Check the backend console for server errors
- Review Supabase logs in the dashboard
- Ensure all environment variables are properly set

## Next Steps

Once you have the basic setup working:

1. **Add OpenAI API key** for the AI assistant feature
2. **Set up Judge0 API** for code execution
3. **Add more sample data** (topics, problems, test cases)
4. **Customize the UI** and add more features
5. **Deploy to production** when ready

## Production Deployment

For production deployment:

1. Update Supabase Auth settings with your production URLs
2. Set up proper environment variables on your hosting platform
3. Configure custom domain in Supabase if needed
4. Enable email confirmations and other security features
