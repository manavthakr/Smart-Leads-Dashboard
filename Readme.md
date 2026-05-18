# Smart Leads Dashboard

A full-stack Lead Management Dashboard built using the MERN Stack with TypeScript, designed with scalable architecture, secure authentication, advanced filtering, role-based access control, and a clean responsive UI.

---

# 🚀 Features

## 🔐 Authentication & Authorization
- JWT-based Authentication
- User Registration & Login
- Password Hashing using bcrypt
- Protected Routes
- Auth Middleware
- Role-Based Access Control (Admin & Sales User)

---

## 📋 Leads Management
- Create Lead
- Update Lead
- Delete Lead
- View All Leads
- View Single Lead Details

### Lead Fields
- Name
- Email
- Status
  - New
  - Contacted
  - Qualified
  - Lost
- Source
  - Website
  - Instagram
  - Referral
- Created At

---

## 🔍 Advanced Filtering & Search
- Filter by Status
- Filter by Source
- Search by Name or Email
- Combined Multi-filter Support
- Debounced Search
- Sort by Latest & Oldest

### Example
- Status = Qualified
- Source = Instagram
- Search = Rahul

---

# 📄 Pagination
- Backend Pagination
- 10 Records per Page
- Pagination Metadata
- Optimized Query Handling using skip & limit

---

# 🎨 Frontend Features
- Responsive Dashboard UI
- Reusable Components
- Proper Folder Structure
- Loading States
- Empty States
- Error Handling UI
- Form Validation
- Clean User Experience

---

# 📤 Additional Features
- CSV Export Functionality
- Docker Setup
- RESTful APIs
- Centralized Error Handling
- Request Validation
- Proper TypeScript Interfaces & Types
- Scalable Architecture

---

# 🌙 Bonus Feature
- Dark Mode Support

---

# 🛠 Tech Stack

## Frontend
- React.js
- TypeScript
- TailwindCSS
- Axios
- React Router DOM

## Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcrypt

## DevOps
- Docker

---

# 📁 Folder Structure

```bash
frontend/
 ├── src/
 ├── components/
 ├── pages/
 ├── hooks/
 ├── api/
 ├── types/
 └── utils/

backend/
 ├── src/
 ├── controllers/
 ├── routes/
 ├── models/
 ├── middleware/
 ├── config/
 └── types/
```

---

# ⚙️ Environment Variables

Create a `.env` file in the `backend` directory.

## Example

```env
PORT=4000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:4173
```

---

# 📦 Installation & Setup

## Clone Repository

```bash
git clone https://github.com/your-username/smart-leads-dashboard.git
```

---

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# 🐳 Docker Setup

Build and run the full stack with MongoDB using Docker Compose:

```bash
docker-compose up --build
```

Open the app at `http://localhost:4173`.

---

# 📡 API Standards
- RESTful API Structure
- Proper HTTP Status Codes
- Centralized Error Handling
- Request Validation
- Clean Response Format

---

# 📈 Future Improvements
- Email Notifications
- Analytics Dashboard
- Real-time Updates using Socket.IO
- Lead Activity Timeline

---

# 👨‍💻 Author
Manav Thakur

---

# 📄 License
This project is created for internship assignment evaluation purposes.