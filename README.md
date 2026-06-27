# 🤝 NGOConnect — Centralized NGO Management & Donation Platform

<div align="center">

![NGOConnect Banner](https://img.shields.io/badge/NGOConnect-Platform-2563eb?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bTAgMThjLTQuNDIgMC04LTMuNTgtOC04czMuNTgtOCA4LTggOCAzLjU4IDggOC0zLjU4IDgtOCA4eiIvPjwvc3ZnPg==)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A production-ready full-stack web platform connecting NGOs, donors, and administrators through verified profiles, campaign fundraising, and transparent donation tracking.**

[🌐 Live Demo](#) · [📖 Documentation](#table-of-contents) · [🐛 Report Bug](https://github.com/yourusername/centralized-ngo-platform/issues) · [✨ Request Feature](https://github.com/yourusername/centralized-ngo-platform/issues)

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [MongoDB Setup](#mongodb-setup)
  - [Running Locally](#running-locally)
- [API Reference](#-api-reference)
- [User Roles & Permissions](#-user-roles--permissions)
- [Deployment](#-deployment)
  - [Deploy Backend on Vercel](#deploy-backend-on-vercel)
  - [Deploy Frontend on Vercel](#deploy-frontend-on-vercel)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🌟 About the Project

NGOConnect solves critical problems in the NGO ecosystem:

| ❌ Problem | ✅ Solution |
|---|---|
| NGOs lack digital presence | Professional profile pages with logo, description & category |
| NGOs struggle to raise funds | Full campaign management with real-time progress tracking |
| Donors can't verify genuine NGOs | Admin-controlled verification badge system |
| No centralized campaign system | CRUD campaigns with image uploads & deadlines |
| Admins need management tools | Powerful admin dashboard with full platform control |
| Donors need transparency | Live donation amounts, progress bars, donation history |

---

## ✨ Features

### 🌐 Public Website
- Responsive landing page with live statistics
- Browse & search NGOs by name, category, verification status
- Campaign detail pages with donation progress bars
- NGO detail pages showing active campaigns
- About page with mission, vision & contact form

### 🔐 Authentication
- JWT-based authentication with secure token storage
- bcrypt password hashing (12 salt rounds)
- Role-based access control — Admin / NGO / Donor
- Protected dashboard routes with middleware

### 💝 Donor Dashboard
- Personal donation history with campaign & NGO details
- Favourite NGOs management (add/remove)
- Total donation statistics overview

### 🏢 NGO Dashboard
- Create, edit, and delete campaigns with image uploads
- Real-time raised amount tracking per campaign
- Complete NGO profile management (logo, description, registration)
- Verification status indicator

### 🛡️ Admin Dashboard
- Platform-wide statistics (users, NGOs, campaigns, donations)
- View and manage all registered users
- Verify or revoke NGO verification badges
- Remove NGOs with cascading campaign cleanup

---

## 🛠 Tech Stack

### Frontend
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat&logo=bootstrap&logoColor=white)

### Backend
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)

### Database
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat&logo=mongoose&logoColor=white)

### Security
![JWT](https://img.shields.io/badge/JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white)
![bcrypt](https://img.shields.io/badge/bcrypt-003A70?style=flat)

### Deployment
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=flat&logo=mongodb&logoColor=white)

---

## 📁 Project Structure

```
Centralized-NGO-Platform/
│
├── 📁 client/                          # Frontend (Static Files)
│   ├── 📁 assets/
│   │   └── 📁 css/
│   │       ├── style.css               # Global styles & variables
│   │       ├── dashboard.css           # Dashboard sidebar & layout
│   │       ├── forms.css               # Auth form styles
│   │       └── responsive.css          # Media queries
│   │
│   ├── 📁 js/
│   │   ├── api.js                      # Centralized API calls (all endpoints)
│   │   ├── auth.js                     # Auth state, login, register, JWT
│   │   ├── campaign.js                 # Campaign detail page & donations
│   │   ├── dashboard.js                # All 3 dashboard controllers
│   │   ├── donation.js                 # Donation row render helper
│   │   ├── ngo.js                      # NGO listing & detail pages
│   │   └── utils.js                    # Helpers, toasts, formatters
│   │
│   ├── 📁 pages/
│   │   ├── about.html                  # About, mission, vision, contact
│   │   ├── admin-dashboard.html        # Admin panel (verify NGOs, manage users)
│   │   ├── campaign-details.html       # Campaign info + donate widget
│   │   ├── donor-dashboard.html        # Donor history & favourites
│   │   ├── login.html                  # Login page
│   │   ├── ngo-dashboard.html          # NGO campaign management
│   │   ├── ngo-details.html            # NGO public profile
│   │   ├── ngos.html                   # NGO listing with filters
│   │   └── register.html               # Registration page
│   │
│   ├── index.html                      # Homepage
│   └── vercel.json                     # Vercel frontend config
│
├── 📁 server/                          # Backend (Node.js + Express)
│   ├── 📁 config/
│   │   └── db.js                       # MongoDB Atlas connection
│   │
│   ├── 📁 controllers/
│   │   ├── adminController.js          # Admin stats, verify, remove NGO
│   │   ├── authController.js           # Register, login, get profile
│   │   ├── campaignController.js       # Campaign CRUD
│   │   ├── donationController.js       # Donate, history, favourites
│   │   └── ngoController.js            # NGO list, detail, update profile
│   │
│   ├── 📁 middleware/
│   │   ├── auth.js                     # JWT protect + role authorize
│   │   ├── errorHandler.js             # Centralized error handling
│   │   └── upload.js                   # Multer file upload config
│   │
│   ├── 📁 models/
│   │   ├── Campaign.js                 # Campaign schema
│   │   ├── Donation.js                 # Donation schema
│   │   ├── Favourite.js                # Donor-NGO favourite schema
│   │   ├── NGO.js                      # NGO schema
│   │   └── User.js                     # User schema with bcrypt hook
│   │
│   ├── 📁 routes/
│   │   ├── adminRoutes.js              # /api/admin/*
│   │   ├── authRoutes.js               # /api/auth/*
│   │   ├── campaignRoutes.js           # /api/campaigns/*
│   │   ├── donationRoutes.js           # /api/donations/*
│   │   └── ngoRoutes.js                # /api/ngos/*
│   │
│   ├── 📁 utils/
│   │   └── generateToken.js            # JWT token generator
│   │
│   ├── 📁 uploads/                     # Uploaded images (gitignored)
│   ├── .env.example                    # Environment variable template
│   ├── seed.js                         # Creates first admin user
│   ├── server.js                       # App entry point
│   ├── package.json                    # Dependencies
│   └── vercel.json                     # Vercel backend config
│
├── .gitignore
├── package.json                        # Root scripts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher
- [Git](https://git-scm.com/)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account (free tier)
- A code editor like [VS Code](https://code.visualstudio.com/)

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/yourusername/centralized-ngo-platform.git
cd centralized-ngo-platform
```

**2. Install backend dependencies**
```bash
cd server
npm install
```

### Environment Variables

**3. Create your `.env` file**

```bash
# Linux / macOS
cp server/.env.example server/.env

# Windows PowerShell
copy server\.env.example server\.env
```

**4. Fill in your `.env` values**

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/ngo-platform?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_minimum_32_characters_long
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://127.0.0.1:5500
```

> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

### MongoDB Setup

**5. Set up MongoDB Atlas**

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free account
2. Click **Create a New Cluster** → choose free tier (M0)
3. Go to **Database Access** → **Add New Database User**
   - Set a username and strong password
   - Role: **Read and write to any database**
4. Go to **Network Access** → **Add IP Address**
   - For development: Add your current IP
   - For production: Click **Allow Access from Anywhere** (`0.0.0.0/0`)
5. Go to **Database** → **Connect** → **Connect your application**
6. Copy the connection string and paste it in your `.env` as `MONGO_URI`
7. Replace `<username>` and `<password>` with your credentials

### Running Locally

**6. Seed the admin user**
```bash
cd server
node seed.js
```

Output:
```
✅ Admin created successfully!
   Email: admin@ngoconnect.in
   Password: admin123456
```

**7. Start the backend server**

```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Backend runs at: `http://localhost:5000`

**8. Start the frontend**

Open a new terminal:

```bash
# Using Node http-server
npx http-server client -p 3000

# Using Python
cd client && python -m http.server 3000
```

Or use **VS Code Live Server** extension:
- Right-click `client/index.html` → **Open with Live Server**
- Opens at `http://127.0.0.1:5500`

**9. Open in browser**

```
http://localhost:3000
```

---

## 📡 API Reference

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/auth/register` | Public | Register a new user |
| `POST` | `/auth/login` | Public | Login and receive JWT token |
| `GET` | `/auth/profile` | Private | Get logged-in user profile |

**Register Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "donor",
  "phone": "+91 98765 43210",
  "city": "Mumbai"
}
```

**Login Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64f...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "donor"
  }
}
```

---

### NGO Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/ngos` | Public | Get all NGOs (supports filters) |
| `GET` | `/ngos/:id` | Public | Get single NGO + its campaigns |
| `PUT` | `/ngos/profile` | NGO only | Create or update NGO profile |

**Query Parameters for GET /ngos:**
```
?search=education       # Search by name or description
?category=Healthcare    # Filter by category
?verified=true          # Show only verified NGOs
```

---

### Campaign Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/campaigns` | Public | Get all campaigns |
| `GET` | `/campaigns/:id` | Public | Get single campaign details |
| `POST` | `/campaigns` | NGO only | Create a new campaign |
| `PUT` | `/campaigns/:id` | NGO only | Update a campaign |
| `DELETE` | `/campaigns/:id` | NGO only | Delete a campaign |

---

### Donation Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/donations` | Donor only | Make a donation |
| `GET` | `/donations/history` | Donor only | Get donation history |
| `POST` | `/donations/favourite` | Donor only | Toggle NGO favourite |
| `GET` | `/donations/favourites` | Donor only | Get favourite NGOs |

**Donation Request Body:**
```json
{
  "campaignId": "64f...",
  "amount": 500
}
```

---

### Admin Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/admin/dashboard` | Admin only | Platform statistics |
| `GET` | `/admin/users` | Admin only | All registered users |
| `GET` | `/admin/ngos` | Admin only | All NGOs |
| `GET` | `/admin/campaigns` | Admin only | All campaigns |
| `PUT` | `/admin/verify/:id` | Admin only | Verify / revoke NGO |
| `DELETE` | `/admin/remove-ngo/:id` | Admin only | Remove NGO + campaigns |

> All private endpoints require: `Authorization: Bearer <token>` header

---

## 👥 User Roles & Permissions

| Feature | 🛡️ Admin | 🏢 NGO | 💝 Donor | 🌐 Public |
|---------|----------|--------|---------|---------|
| Browse NGOs & Campaigns | ✅ | ✅ | ✅ | ✅ |
| View NGO & Campaign Details | ✅ | ✅ | ✅ | ✅ |
| Register & Login | ✅ | ✅ | ✅ | — |
| Create / Edit Campaigns | ❌ | ✅ | ❌ | ❌ |
| Make Donations | ❌ | ❌ | ✅ | ❌ |
| Manage Favourite NGOs | ❌ | ❌ | ✅ | ❌ |
| Verify / Revoke NGOs | ✅ | ❌ | ❌ | ❌ |
| Remove NGOs | ✅ | ❌ | ❌ | ❌ |
| View All Users | ✅ | ❌ | ❌ | ❌ |
| View Platform Stats | ✅ | ❌ | ❌ | ❌ |

---

## 🔑 Default Credentials

After running `node seed.js`:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@ngoconnect.in | admin123456 |

> ⚠️ Change the admin password immediately after first login in production!

Register NGO and Donor accounts through the `/pages/register.html` page.

---

## ☁️ Deployment

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/centralized-ngo-platform.git
git branch -M main
git push -u origin main
```

### Step 2 — Add vercel.json files

**`server/vercel.json`**
```json
{
  "version": 2,
  "builds": [{ "src": "server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "server.js" }]
}
```

**`client/vercel.json`**
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Step 3 — Update server.js for Vercel

Replace `app.listen(...)` with:
```javascript
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
module.exports = app;
```

### Deploy Backend on Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repository
3. Set **Root Directory** → `server`
4. Add Environment Variables:

| Key | Value |
|-----|-------|
| `MONGO_URI` | Your MongoDB Atlas URI |
| `JWT_SECRET` | Your secret key |
| `JWT_EXPIRES_IN` | `7d` |
| `NODE_ENV` | `production` |
| `CLIENT_URL` | `*` (update after frontend deploys) |

5. Click **Deploy**
6. Copy the backend URL (e.g. `https://ngo-backend.vercel.app`)

### Deploy Frontend on Vercel

1. Update `API_BASE` in `client/js/api.js`:
```javascript
const API_BASE = 'https://ngo-backend.vercel.app/api';
```

2. Push the change:
```bash
git add . && git commit -m "Update API URL" && git push
```

3. Go to [vercel.com](https://vercel.com) → **Add New Project** again
4. Import the **same repo**
5. Set **Root Directory** → `client`
6. Click **Deploy**
7. Copy your frontend URL (e.g. `https://ngo-platform.vercel.app`)

### Final Step — Update CORS

Go to your backend project on Vercel → **Settings** → **Environment Variables**:
- Update `CLIENT_URL` to your frontend URL
- Click **Redeploy**

### MongoDB Atlas — Allow All IPs
1. MongoDB Atlas → **Network Access**
2. **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`)
3. Confirm

---

## 🔒 Security Features

- ✅ Passwords hashed with **bcrypt** (12 salt rounds)
- ✅ **JWT tokens** with configurable expiry
- ✅ **Role-based access control** on every protected route
- ✅ Input validation on all API endpoints
- ✅ Centralized error handling (no stack traces in production)
- ✅ **CORS** restricted to configured client URL
- ✅ File upload validation (type & 5MB size limit)
- ✅ Sensitive fields excluded from all API responses
- ✅ Environment variables for all secrets

---

## 🤝 Contributing

Contributions are welcome and appreciated!

1. Fork the repository
2. Create your feature branch
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. Commit your changes
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. Push to the branch
   ```bash
   git push origin feature/AmazingFeature
   ```
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 📬 Contact

**Project Maintainer** — [Your Name](https://github.com/yourusername)

📧 Email: your.email@example.com  
🔗 GitHub: [@yourusername](https://github.com/yourusername)  
🌐 Live Demo: [https://ngo-platform.vercel.app](#)

---

<div align="center">

Built with ❤️ for social good.

⭐ Star this repo if you found it helpful!

</div>
