# AI & Robotics Summer Workshop

A premium, modern, and fully responsive landing page and registration platform for an educational workshop brand. Built with a full-stack architecture using the MERN stack (MongoDB, Express.js, React, Node.js) and enhanced with TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Premium UI/UX:** Modern, child-friendly yet highly professional design tailored for an ed-tech startup.
- **Dynamic Animations:** Smooth scroll animations and hover effects powered by Framer Motion.
- **Responsive Design:** Mobile-first approach ensuring pixel-perfect layout across all devices (Desktop, Tablet, Mobile).
- **Robust Registration Flow:** 
  - Strict client-side validation using React Hook Form.
  - Interactive UI feedback (loading spinners, "Submitting..." text).
  - Sleek toast notifications via React Toastify.
- **Secure Backend API:** Custom Express REST API with an MVC-style architecture.
- **Database Integration:** Seamlessly saves all validated student enquiries to MongoDB Atlas.
- **Type-Safe:** Entire frontend built with strict TypeScript for maximum reliability and developer experience.

## 💻 Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- React Hook Form
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB & Mongoose
- CORS & Dotenv

## 🛠️ Installation & Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed and a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster set up (or a local MongoDB instance).

### 1. Clone the repository

```bash
git clone https://github.com/Arpit6691/ai-robotics-summer-workshop.git
cd ai-robotics-summer-workshop
```

### 2. Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
npm install
```

**Environment Variables:**
Create a `.env` file in the `backend` directory and add your MongoDB connection string and Port:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/workshop?appName=educationtech
```

**Start the Backend Server:**

```bash
node server.js
```

### 3. Frontend Setup

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
```

**Environment Variables:**
Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000
```

**Start the Frontend Server:**

```bash
npm run dev
```

The application will be running at `http://localhost:5173`.

## 📦 Deployment Ready

This project is structured for easy deployment to cloud platforms:
- **Frontend:** Optimized for Vercel. Connect your repository, specify the root directory as `frontend`, and configure `VITE_API_URL`.
- **Backend:** Optimized for Render or Heroku. Connect your repository, specify the root directory as `backend`, set your `Start Command` to `node server.js`, and add `MONGO_URI` in the environment secrets.

---
*Designed & Developed for the AI & Robotics Summer Workshop.*
