# NGOConnect — Centralized NGO Management & Donation Platform

A full-stack web application that connects NGOs, donors, and administrators on one transparent platform.

---

## Project Overview

NGOConnect solves real problems in the NGO ecosystem:

| Problem | Solution |
|---|---|
| NGOs lack digital presence | Profile pages, logos, descriptions |
| NGOs struggle to fundraise | Campaign management with progress tracking |
| Donors can't identify genuine NGOs | Admin-verified badge system |
| No campaign management system | Full CRUD campaigns with images & deadlines |
| Admins need verification tools | Admin dashboard with verify/revoke controls |
| Donors need transparency | Real-time donation amounts, progress bars |

---

## Features

### Public Website
- Responsive landing page with stats, featured NGOs & campaigns
- Browse & search NGOs by name, category, verification status
- Campaign detail pages with donation progress
- NGO detail pages with active campaigns
- About page with mission, vision, contact form

### Authentication
- JWT-based auth with secure token storage
- bcrypt password hashing (12 rounds)
- Role-based access control (Admin / NGO / Donor)
- Protected dashboard routes

### Donor Dashboard
- Donation history with campaign & NGO details
- Favourite NGOs management
- Total donation stats

### NGO Dashboard
- Create, edit, delete campaigns (with image uploads)
- View total raised amount per campaign
- Manage NGO profile (logo, description, registration)
- Verification status indicator

### Admin Dashboard
- Platform-wide statistics
- View all users, NGOs, campaigns
- Verify or revoke NGO verification
- Remove NGOs (cascades campaign deletion)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap 5, Vanilla JS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT, bcryptjs |
| File Upload | Multer |
| Deployment | Netlify/Vercel (frontend), Render (backend), MongoDB Atlas (DB) |

---

## Folder Structure

```
Centralized-NGO-Platform/
│
├── client/                        # Frontend (static files)
│   ├── assets/
│   │   ├── css/
│   │   │   ├── style.css          # Global styles
│   │   │   ├── dashboard.css      # Dashboard layout
│   │   │   ├── forms.css          # Auth form styles
│   │   │   └── responsive.css     # Media queries
│   │   └── images/
│   ├── js/
│   │   ├── api.js                 # Centralized API calls
│   │   ├── auth.js                # Auth state, login/register
│   │   ├── campaign.js            # Campaign detail & donation
│   │   ├── dashboard.js           # All 3 dashboards
│   │   ├── donation.js            # Donation helpers
│   │   ├── ngo.js                 # NGO listing & details
│   │   └── utils.js               # Helpers, toasts, formatters
│   ├── pages/
│   │   ├── about.html
│   │   ├── admin-dashboard.html
│   │   ├── campaign-details.html
│   │   ├── donor-dashboard.html
│   │   ├── login.html
│   │   ├── ngo-dashboard.html
│   │   ├── ngo-details.html
│   │   ├── ngos.html
│   │   └── register.html
│   └── index.html                 # Homepage
│
└── server/                        # Backend (Node.js + Express)
    ├── config/
    │   └── db.js                  # MongoDB connection
    ├── controllers/
    │   ├── adminController.js
    │   ├── authController.js
    │   ├── campaignController.js
    │   ├── donationController.js
    │   └── ngoController.js
    ├── middleware/
    │   ├── auth.js                # JWT protect + authorize
    │   ├── errorHandler.js        # Centralized error handling
    │   └── upload.js              # Multer file upload
    ├── models/
    │   ├── Campaign.js
    │   ├── Donation.js
    │   ├── Favourite.js
    │   ├── NGO.js
    │   └── User.js
    ├── routes/
    │   ├── adminRoutes.js
    │   ├── authRoutes.js
    │   ├── campaignRoutes.js
    │   ├── donationRoutes.js
    │   └── ngoRoutes.js
    ├── utils/
    │   └── generateToken.js
    ├── uploads/                   # Uploaded images (gitignored)
    ├── seed.js                    # Create initial admin user
    ├── server.js                  # Entry point
    └── package.json
```

---

## Installation & Setup

### Prerequisites
- Node.js v18+
- npm v9+
- MongoDB Atlas account (free tier works)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/centralized-ngo-platform.git
cd centralized-ngo-platform
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/ngo-platform?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret_string
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### 4. MongoDB Atlas Setup

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Create a database user under **Database Access**
4. Allow your IP under **Network Access** (or `0.0.0.0/0` for development)
5. Click **Connect → Connect your application** and copy the connection string
6. Replace `<user>` and `<password>` in your `.env` MONGO_URI

### 5. Seed Admin User
```bash
cd server
node seed.js
```

This creates:
- **Email:** `admin@ngoconnect.in`
- **Password:** `admin123456`

> ⚠️ Change the admin password after first login in production!

### 6. Start the Backend
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server starts at: `http://localhost:5000`

### 7. Run the Frontend

**Option A — Simple (open directly):**
```bash
# Just open client/index.html in your browser
open client/index.html
```

**Option B — Local server (recommended to avoid CORS issues):**
```bash
# Using Python
cd client && python3 -m http.server 3000

# Or using Node.js http-server
npx http-server client -p 3000

# Or using VS Code Live Server extension
```

Frontend runs at: `http://localhost:3000`

---

## Environment Variables

| Variable | Description | Example |
|---|---|---|
| `PORT` | Backend server port | `5000` |
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for JWT signing | `your-long-random-secret` |
| `JWT_EXPIRES_IN` | JWT token expiry | `7d` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:3000` |

---

## API Reference

### Authentication
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login & get JWT |
| GET | `/api/auth/profile` | Private | Get current user profile |

### NGOs
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/ngos` | Public | List all NGOs (with filters) |
| GET | `/api/ngos/:id` | Public | Get NGO + its campaigns |
| PUT | `/api/ngos/profile` | NGO only | Create/update NGO profile |

### Campaigns
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/campaigns` | Public | List all campaigns |
| GET | `/api/campaigns/:id` | Public | Get campaign details |
| POST | `/api/campaigns` | NGO only | Create campaign |
| PUT | `/api/campaigns/:id` | NGO only | Update campaign |
| DELETE | `/api/campaigns/:id` | NGO only | Delete campaign |

### Donations
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/donations` | Donor only | Make a donation |
| GET | `/api/donations/history` | Donor only | Get donation history |
| POST | `/api/donations/favourite` | Donor only | Toggle NGO favourite |
| GET | `/api/donations/favourites` | Donor only | Get favourite NGOs |

### Admin
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/admin/dashboard` | Admin only | Platform statistics |
| GET | `/api/admin/users` | Admin only | All users |
| GET | `/api/admin/ngos` | Admin only | All NGOs |
| GET | `/api/admin/campaigns` | Admin only | All campaigns |
| PUT | `/api/admin/verify/:id` | Admin only | Verify/revoke NGO |
| DELETE | `/api/admin/remove-ngo/:id` | Admin only | Remove NGO |

---

## User Roles & Permissions

| Feature | Admin | NGO | Donor | Public |
|---|---|---|---|---|
| Browse NGOs & Campaigns | ✅ | ✅ | ✅ | ✅ |
| Register / Login | ✅ | ✅ | ✅ | — |
| Create Campaigns | ❌ | ✅ | ❌ | ❌ |
| Make Donations | ❌ | ❌ | ✅ | ❌ |
| Verify NGOs | ✅ | ❌ | ❌ | ❌ |
| Remove NGOs | ✅ | ❌ | ❌ | ❌ |
| View All Users | ✅ | ❌ | ❌ | ❌ |
| Manage Favourites | ❌ | ❌ | ✅ | ❌ |

---

## Deployment

### Backend — Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add all environment variables from `.env`
6. Deploy!

### Frontend — Netlify

1. Go to [netlify.com](https://netlify.com) → Add New Site → Import from Git
2. Set:
   - **Base directory:** `client`
   - **Publish directory:** `client` (no build needed)
3. Deploy!
4. Update `API_BASE` in `client/js/api.js` to your Render backend URL

### Frontend — Vercel

```bash
npm install -g vercel
cd client
vercel --prod
```

### After Deployment
- Update `CLIENT_URL` in backend env vars to your Netlify/Vercel URL
- Update `API_BASE` in `client/js/api.js` to your Render URL
- Run the seed script against your production MongoDB

---

## Security Features

- JWT tokens with configurable expiry
- Passwords hashed with bcrypt (12 salt rounds)
- Role-based access control (RBAC) on every protected route
- Input validation on all API endpoints
- Centralized error handling (no stack traces in production)
- CORS restricted to configured client URL
- File upload validation (type + size limits)
- Sensitive fields excluded from API responses

---

## Default Credentials (after seeding)

| Role | Email | Password |
|---|---|---|
| Admin | admin@ngoconnect.in | admin123456 |

> Register new NGO and Donor accounts through the `/pages/register.html` page.

---

## License

MIT License — free to use for personal and commercial projects.

---

Built with ❤️ for social good.
#   C e n t r a l i z e d - N G O - P l a t f o r m  
 