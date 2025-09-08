# Call Analytics Dashboard

A modern call analytics dashboard built with React (frontend) and Node.js (backend) as separate applications.

## Architecture

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript + PostgreSQL
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Session-based with static login

## Project Structure

```
├── frontend/          # React frontend application
├── backend/           # Node.js backend API
├── start-frontend.sh  # Script to start frontend
├── start-backend.sh   # Script to start backend
└── .env.example       # Environment variables template
```

## Quick Start

### Prerequisites
- Node.js 18.20+
- PostgreSQL database
- npm or yarn

### Installation

1. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Setup Environment Variables**
   ```bash
   # Copy example env files
   cp .env.example backend/.env
   cp .env.example frontend/.env
   
   # Update backend/.env with your database credentials
   # Update frontend/.env with API URL if needed
   ```

4. **Setup Database**
   ```bash
   cd backend
   npm run db:push
   ```

### Running the Applications

#### Option 1: Run Both Applications Simultaneously

**Terminal 1** - Start Backend (API server):
```bash
./start-backend.sh
# or
cd backend && npm run dev
```
Backend will run on: http://localhost:3001

**Terminal 2** - Start Frontend (React app):
```bash
./start-frontend.sh
# or  
cd frontend && npm run dev
```
Frontend will run on: http://localhost:5173

#### Option 2: Run with Scripts
```bash
# Start backend
chmod +x start-backend.sh
./start-backend.sh

# Start frontend (in new terminal)
chmod +x start-frontend.sh  
./start-frontend.sh
```

## Environment Variables

### Backend (.env in backend/ folder)
```
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
SESSION_SECRET=your-secure-session-secret
NODE_ENV=development
PORT=3001
```

### Frontend (.env in frontend/ folder)  
```
VITE_API_URL=http://localhost:3001
```

## Development

### Backend Development
```bash
cd backend
npm run dev          # Start development server
npm run build        # Build for production
npm run db:push      # Update database schema
npm run db:studio    # Open database GUI
```

### Frontend Development
```bash
cd frontend
npm run dev          # Start development server  
npm run build        # Build for production
npm run preview      # Preview production build
```

## API Endpoints

The backend API runs on port 3001 and provides:

- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/data-files` - List of uploaded files
- `POST /api/auth/login` - Static authentication
- `GET /api/auth/user` - Get current user info
- More endpoints for file upload, analysis, etc.

## Features

- 📊 **Dashboard Analytics** - Real-time call analytics and metrics
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🌙 **Dark/Light Mode** - Theme toggle support  
- 🔐 **Authentication** - Secure session-based auth
- 📈 **Data Visualization** - Charts and graphs for call data
- 🎯 **Material Design** - Modern, vibrant UI components
- ⚡ **Fast Development** - Hot reload for both frontend and backend

## Production Deployment

1. Build both applications:
   ```bash
   cd backend && npm run build
   cd frontend && npm run build
   ```

2. Update environment variables for production
3. Deploy backend API to your server  
4. Deploy frontend build to CDN/static hosting
5. Update CORS settings in backend for production domains

## Troubleshooting

- **CORS Issues**: Make sure backend CORS is configured for your frontend domain
- **Database Connection**: Verify DATABASE_URL is correct in backend/.env
- **Port Conflicts**: Backend uses 3001, frontend uses 5173 by default
- **Session Issues**: Ensure SESSION_SECRET is set in backend environment

## License

MIT License