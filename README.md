# Team Task Manager

A modern full-stack web application for team collaboration and task management built with the MERN stack.

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Deployment](#deployment)
- [Screenshots](#screenshots)

## 📖 Overview

Team Task Manager is a comprehensive project and task management solution designed for teams of all sizes. It provides secure authentication, role-based access control, intuitive project tracking, and powerful analytics to help teams collaborate effectively.

## ✨ Features

### Authentication & Security
- User signup and login with JWT authentication
- Password hashing using bcrypt
- Protected routes and role-based access control
- Secure token storage

### Role-Based Access Control
- **Admin Role**: Create projects, manage members, assign tasks, view all analytics
- **Member Role**: View assigned projects/tasks, update own task status, comment on tasks

### Project Management
- Create, edit, and delete projects
- Set project descriptions, deadlines, and status
- Assign team members to projects
- Track project progress percentage

### Task Management
- Create, edit, and delete tasks
- Assign tasks to team members
- Set task priority (Low, Medium, High)
- Track task status (Todo, In Progress, Completed, Overdue)
- Filter and search tasks
- Set task deadlines

### Dashboard & Analytics
- Overview of total projects and tasks
- Status breakdown (pending, in progress, completed)
- Progress charts and visualizations
- Recent activity feed
- User productivity statistics

### UI/UX Features
- Modern, responsive design with Tailwind CSS
- Dark/light mode support
- Animated transitions with Framer Motion
- Glassmorphism card effects
- Loading skeletons and toast notifications
- Mobile-friendly layout

## 🛠️ Tech Stack

### Frontend
- **React.js** + Vite for fast development
- **Tailwind CSS** for utility-first styling
- **React Router DOM** for client-side routing
- **Axios** for HTTP requests
- **React Icons** for iconography
- **Framer Motion** for animations
- **Recharts** for data visualization
- **React Context API** for state management

### Backend
- **Node.js** runtime
- **Express.js** web framework
- **MongoDB** with **Mongoose** ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **dotenv** for environment variables
- **cors** for cross-origin requests
- **helmet** for security headers
- **joi** for input validation

### Deployment
- **Railway** for frontend and backend hosting
- **MongoDB Atlas** for cloud database

## 📁 Folder Structure

```
team-task-manager/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── README.md
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── validations/
│   ├── .env.example
│   ├── server.js
│   ├── package.json
│   └── README.md
├── .gitignore
└── README.md
```

## ⚙️ Installation

### Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB Atlas account (for cloud database)
- Railway account (for deployment)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd team-task-manager
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create .env file from example
   cp .env.example .env
   
   # Edit .env with your MongoDB URI and JWT secret
   # PORT=5000
   # MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>
   # JWT_SECRET=your_jwt_secret_key_here
   # NODE_ENV=development
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   
   # Create .env file for Vite
   echo "VITE_API_URL=http://localhost:5000" > .env
   ```

4. **Start Development Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

5. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔐 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/team-task-manager
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## 🚀 Running the Application

### Development Mode
```bash
# Backend
cd backend
npm run dev

# Frontend  
cd frontend
npm run dev
```

### Production Build
```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
npm start
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (admin only)

### Projects
- `GET /api/projects` - Get all projects (access-controlled)
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create project (admin only)
- `PUT /api/projects/:id` - Update project (admin only)
- `DELETE /api/projects/:id` - Delete project (admin only)
- `PUT /api/projects/:id/add-member` - Add member to project (admin only)
- `PUT /api/projects/:id/remove-member` - Remove member from project (admin only)

### Tasks
- `GET /api/tasks` - Get tasks (with filtering)
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🚂 Deployment to Railway

### Prerequisites
- Railway account
- MongoDB Atlas cluster

### Steps

1. **Create MongoDB Atlas Cluster**
   - Sign up at [MongoDB Atlas](https://cloud.mongodb.com)
   - Create a free cluster
   - Create a database user and get connection string
   - Whitelist your IP address or allow access from anywhere

2. **Deploy Backend to Railway**
   - Sign up at [Railway](https://railway.app)
   - Click "New Project" → "Deploy from GitHub"
   - Connect your GitHub repository
   - Railway will auto-detect the backend directory
   - Add environment variables:
     - `PORT` (Railway provides this automatically)
     - `MONGODB_URI` (your MongoDB Atlas connection string)
     - `JWT_SECRET` (generate a secure random string)
     - `NODE_ENV=production`

3. **Deploy Frontend to Railway**
   - Create another new project in Railway
   - Connect the same GitHub repository
   - Railway should detect the frontend directory
   - Add environment variable:
     - `VITE_API_URL` (your deployed backend URL, e.g., https://your-backend.up.railway.app)
   - Set build command: `npm run build`
   - Set publish directory: `frontend/dist`

4. **Verify Deployment**
   - Railway will automatically build and deploy your applications
   - Visit your frontend URL to access the application
   - Test authentication and core features

## 📸 Screenshots

*(Add screenshots here showing different pages of the application)*

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add some AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- MongoDB Atlas for providing free cloud database
- Railway for easy deployment platform
- The open-source community for all the amazing tools used

---

**Team Task Manager** - Built with ❤️ for productive teams

For support or questions, please open an issue in the repository.#   t a s k - t r a c k - m a n a g e r  
 #   t a s k - t r a c k - m a n a g e r  
 