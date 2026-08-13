# 🚀 ROXILER STORE RATING SYSTEM

A complete full-stack web application developed for the **Roxiler Store Rating System Campus Coding Challenge**.

The platform provides a unified role-based system where administrators can manage users and stores, normal users can browse and rate stores, and store owners can monitor their store's rating performance.

The application also includes a **Roxiler AI Assistant** that provides authorized, role-specific insights for administrators and store owners through a controlled backend architecture.

---

## 📌 Project Overview

The **Roxiler Store Rating System** is a multi-role SaaS-style web application designed around store discovery, rating management, administration, and store analytics.

The application supports three roles:

* **ADMIN**
* **USER**
* **STORE_OWNER**

Each role gets a dedicated dashboard and only the functionality permitted for that role.

### Core capabilities

* Unified authentication system
* Role-based authorization
* Store management
* User management
* Store search
* Filtering
* Ascending/descending sorting
* 1–5 star ratings
* Rating modification
* Store-owner analytics
* Password management
* Frontend and backend validation
* Responsive modern UI
* AI-powered administrative assistant

---

# 🌟 Key Features

## 🔐 1. Authentication & Security

* Single login system for all three roles
* JWT-based authentication
* Secure password hashing using `bcryptjs`
* Role-based route protection
* Protected backend APIs
* Change password functionality
* Logout functionality
* Passwords are never returned in API responses
* Environment variables used for sensitive configuration

---

## ✅ 2. Validation Rules

Validation is implemented on both the frontend and backend.

| Field        | Requirement                                  |
| ------------ | -------------------------------------------- |
| **Name**     | Minimum 20 characters, maximum 60 characters |
| **Address**  | Maximum 400 characters                       |
| **Password** | 8–16 characters                              |
| **Password** | At least 1 uppercase letter                  |
| **Password** | At least 1 special character                 |
| **Email**    | Standard email validation                    |
| **Rating**   | Integer from 1 to 5                          |

Invalid requests are rejected by the backend even if frontend validation is bypassed.

---

# 👨‍💼 3. ADMIN Features

Administrators have access to the complete platform management dashboard.

### Dashboard

* Total Registered Users
* Total Registered Stores
* Total Submitted Ratings

### User Management

* Add users
* Add administrators
* Add store owners
* View all users
* Search users
* Filter users by:

  * Name
  * Email
  * Address
  * Role
* Sort user listings:

  * Ascending
  * Descending
* View user details
* View Store Owner store rating information

### Store Management

* Add stores
* Assign Store Owners
* View all stores
* Search stores
* Filter stores
* Sort stores
* View:

  * Store Name
  * Store Email
  * Store Address
  * Overall Rating

### AI Assistant

Administrators can use the Roxiler AI Assistant for authorized system-level questions such as:

* Total users
* Total stores
* Total ratings
* Store performance
* Top-rated stores
* User-related statistics
* Recent rating information

---

# 👤 4. NORMAL USER Features

Normal users can:

* Register
* Login
* Change password
* Logout
* View all registered stores
* Search stores by:

  * Store Name
  * Store Address
* Sort store listings
* View overall store rating
* View their own submitted rating
* Submit a rating from 1–5
* Modify an existing rating

### Rating Rules

A user can submit only **one rating per store**.

If a rating already exists, the user can modify it instead of creating a duplicate rating.

The interface uses an interactive star-rating component.

---

# 🏪 5. STORE OWNER Features

Store Owners receive a dedicated dashboard for their assigned store.

They can view:

* Store Name
* Store Email
* Store Address
* Average Rating
* Total Ratings
* Rating distribution
* Users who submitted ratings

Store Owners can also:

* Login
* Change password
* Logout
* Use the Roxiler AI Assistant for store-specific analytics

### Store Owner Data Isolation

Store Owners can only access information belonging to their assigned store.

They cannot access system-wide administrative information.

---

# 🤖 6. Roxiler AI Assistant

The application includes an integrated **Roxiler AI Assistant** available to authorized users.

The assistant is designed as a controlled backend-powered copilot rather than allowing the browser to directly access the database.

### Architecture

```text
React Chat Interface
        ↓
POST /api/assistant/chat
        ↓
JWT Authentication
        ↓
Role Authorization
        ↓
Controlled Assistant Tools
        ↓
Prisma Database Queries
        ↓
Structured Context
        ↓
LLM Provider / Structured Fallback
        ↓
Assistant Response
```

### Admin AI Capabilities

Examples:

```text
How many users are registered?
How many stores are available?
How many ratings have been submitted?
Which stores have the highest ratings?
Show recent rating activity.
Summarize platform performance.
```

### Store Owner AI Capabilities

Examples:

```text
What is my store's average rating?
How many users rated my store?
What is my rating distribution?
Summarize my store's performance.
```

### AI Safety

The assistant follows strict authorization rules.

* Admins can access authorized system-wide information.
* Store Owners can only access their assigned store information.
* Normal Users do not receive administrative AI access.
* AI API keys remain on the backend.
* The browser never receives database credentials.
* Arbitrary SQL execution is not exposed.
* Passwords and sensitive secrets are never returned.
* Data-changing operations require explicit confirmation where supported.

If an AI provider is unavailable, the application can fall back to controlled structured responses.

---

# 🎨 7. Modern Interactive UI

The application uses a consistent SaaS-style design system.

### UI features

* Responsive layouts
* Modern navigation
* Interactive dashboards
* KPI cards
* Store cards
* Data tables
* Search bars
* Filter controls
* Sort controls
* Interactive star ratings
* Loading skeletons
* Empty states
* Error states
* Success notifications
* Responsive mobile navigation
* Password visibility controls
* Polished authentication screens
* Floating AI Assistant
* Subtle hover and focus interactions

The visual design focuses on:

* Clean spacing
* Strong typography
* Professional colors
* Consistent components
* Clear information hierarchy
* Usability over excessive animation

---

# 🛠️ Technology Stack

## Frontend

* React.js
* Vite
* JavaScript
* Tailwind CSS
* Axios
* React Router
* Lucide React Icons

## Backend

* Node.js
* Express.js
* JavaScript (ES6+)
* REST APIs

## Database

* PostgreSQL

## ORM

* Prisma ORM

## Authentication

* JWT
* bcryptjs

## AI

* Backend AI Service Abstraction
* Controlled Assistant Tools
* LLM Provider Integration
* Structured Fallback Support

---

# 📁 Project Structure

```text
roxiler-store-rating/
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   │
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── adminController.js
│   │   │   ├── assistantController.js
│   │   │   ├── authController.js
│   │   │   ├── ownerController.js
│   │   │   └── storeController.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── roleMiddleware.js
│   │   │
│   │   ├── routes/
│   │   │   ├── adminRoutes.js
│   │   │   ├── assistantRoutes.js
│   │   │   ├── authRoutes.js
│   │   │   ├── ownerRoutes.js
│   │   │   └── storeRoutes.js
│   │   │
│   │   ├── services/
│   │   │   ├── aiService.js
│   │   │   └── assistantTools.js
│   │   │
│   │   ├── utils/
│   │   │   ├── prisma.js
│   │   │   └── validation.js
│   │   │
│   │   └── server.js
│   │
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── assistant/
│   │   │   │   ├── AssistantButton.jsx
│   │   │   │   ├── AssistantPanel.jsx
│   │   │   │   ├── ChatMessage.jsx
│   │   │   │   ├── ConfirmAction.jsx
│   │   │   │   └── SuggestedPrompts.jsx
│   │   │   │
│   │   │   ├── ui/
│   │   │   │   ├── Badge.jsx
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── EmptyState.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── LoadingSkeleton.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── PageHeader.jsx
│   │   │   │   ├── SearchBar.jsx
│   │   │   │   └── SortControl.jsx
│   │   │   │
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Notification.jsx
│   │   │   ├── SortableHeader.jsx
│   │   │   └── StarRating.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ToastContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AddStorePage.jsx
│   │   │   ├── AddUserPage.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── ChangePasswordPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── ManageStoresPage.jsx
│   │   │   ├── ManageUsersPage.jsx
│   │   │   ├── OwnerDashboardPage.jsx
│   │   │   ├── OwnerRatingsPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── UserDetailsPage.jsx
│   │   │   └── UserStoresPage.jsx
│   │   │
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── validation.js
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── screenshots/
│   ├── admin-dashboard.png
│   ├── login-page.png
│   ├── user-store-listings.png
│   └── owner-dashboard.png
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

# 🗄️ Database Design

The application uses **PostgreSQL with Prisma ORM**.

## User

Stores:

* ID
* Name
* Email
* Password
* Address
* Role
* Created At
* Updated At

Roles:

```text
ADMIN
USER
STORE_OWNER
```

## Store

Stores:

* ID
* Store Name
* Email
* Address
* Store Owner
* Created At
* Updated At

## Rating

Stores:

* ID
* Rating
* User ID
* Store ID
* Created At
* Updated At

### Rating Relationship

Each user can submit only one rating for a particular store.

```text
User + Store = Unique Rating
```

This allows a user to modify an existing rating without creating duplicates.

---

# 🔎 Search, Filtering & Sorting

## Normal User

Store search supports:

* Store Name
* Store Address

## Administrator

User/store listings support:

* Name
* Email
* Address
* Role

## Sorting

Important table columns support:

* Ascending
* Descending

Sorting can be applied to fields such as:

* Name
* Email
* Address
* Role
* Rating

---

# 🔌 API Overview

## Authentication

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/change-password
POST /api/auth/logout
```

## Administrator

```text
GET  /api/admin/dashboard
GET  /api/admin/users
POST /api/admin/users
GET  /api/admin/users/:id
GET  /api/admin/stores
POST /api/admin/stores
```

## Stores

```text
GET /api/stores
GET /api/stores/:id
```

## Ratings

```text
POST /api/stores/:storeId/ratings
PUT  /api/stores/:storeId/ratings
```

## Store Owner

```text
GET /api/owner/dashboard
GET /api/owner/ratings
```

## AI Assistant

```text
POST /api/assistant/chat
```

The AI Assistant endpoint is protected using authentication and role-based authorization.

---

# ⚙️ Installation & Setup

## 1. Prerequisites

Install:

* Node.js v18 or higher
* npm
* PostgreSQL
* Git

---

## 2. Clone the Repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/roxiler-store-rating.git
cd roxiler-store-rating
```

---

## 3. Create PostgreSQL Database

Create a PostgreSQL database locally.

Recommended local database name:

```text
shivam_roxiler_rating_db
```

You can use another database name if preferred, as long as `DATABASE_URL` is updated accordingly.

---

# 🔐 Environment Configuration

## Backend

Create:

```text
backend/.env
```

Example:

```env
DATABASE_URL="postgresql://postgres:YOUR_POSTGRES_PASSWORD@localhost:5432/shivam_roxiler_rating_db?schema=public"
JWT_SECRET="YOUR_JWT_SECRET"
PORT=5000

AI_API_KEY=""
AI_MODEL=""
AI_PROVIDER=""
```

**Never commit the real `.env` file or real API keys to GitHub.**

---

## Frontend

Create:

```text
frontend/.env
```

Example:

```env
VITE_API_BASE_URL="http://localhost:5000/api"
```

Only public frontend configuration should be placed in Vite environment variables.

---

# 📦 Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Generate Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

Seed demo data:

```bash
node prisma/seed.js
```

Start the backend:

```bash
npm run dev
```

Backend:

```text
http://localhost:5000
```

---

# 💻 Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

The exact port shown by Vite should be used if the configured port is unavailable.

---

# 🔑 Demo Credentials

The seed script provides demo accounts for the main application roles.

| Role              | Email                | Password      |
| ----------------- | -------------------- | ------------- |
| **ADMIN**         | `admin@roxiler.com`  | `Admin@1234`  |
| **NORMAL USER 1** | `user1@roxiler.com`  | `User@1234`   |
| **NORMAL USER 2** | `user2@roxiler.com`  | `User2@1234`  |
| **STORE OWNER 1** | `owner@roxiler.com`  | `Owner@1234`  |
| **STORE OWNER 2** | `owner2@roxiler.com` | `Owner2@1234` |

### Demo account names

```text
System Administrator User Roxiler
Normal Demo User One Roxiler
Normal Demo User Two Roxiler
Store Owner Demo User Roxiler
Store Owner Two Demo Roxiler
```

These credentials are intended only for local demonstration and testing.

---

# 🤖 AI Assistant Architecture

The AI Assistant uses a controlled service architecture:

```text
React Assistant UI
        │
        ▼
Express Assistant Endpoint
        │
        ▼
JWT + Role Authorization
        │
        ▼
Assistant Tools
        │
        ▼
Prisma
        │
        ▼
Structured Database Context
        │
        ▼
LLM Provider / Fallback
        │
        ▼
Assistant Response
```

### Controlled tools

Examples include:

```text
getDashboardStats()
getStoreStats()
getRecentRatings()
getStores()
getUsers()
getUserCount()
getStoreCount()
getRatingCount()
getTopRatedStores()
```

Tool access is restricted based on the authenticated user's role.

---

# 🔒 Security Practices

* Passwords hashed using bcryptjs
* JWT authentication
* Role-based authorization
* Protected API routes
* PostgreSQL access through Prisma
* Environment-based secret configuration
* AI API keys kept on the backend
* No arbitrary SQL exposed to the AI assistant
* No password data returned by APIs
* Store Owner data scoped to their own store
* `.env` files excluded from Git
* `.env.example` used for configuration documentation

---

# 🧪 Testing

The application has been tested across the major workflows.

## Authentication

* ✅ Admin login
* ✅ Normal User login
* ✅ Store Owner login
* ✅ Protected route access
* ✅ Role-based authorization
* ✅ Change password
* ✅ Logout

## Administrator

* ✅ Dashboard metrics
* ✅ Add users
* ✅ Add administrators
* ✅ Add Store Owners
* ✅ Add stores
* ✅ User listing
* ✅ Store listing
* ✅ User filtering
* ✅ Store searching
* ✅ Sorting
* ✅ User details

## Normal User

* ✅ Registration
* ✅ Store listing
* ✅ Search by name
* ✅ Search by address
* ✅ Submit rating
* ✅ Modify rating
* ✅ Rating validation
* ✅ Change password
* ✅ Logout

## Store Owner

* ✅ Dashboard
* ✅ Average rating
* ✅ Rating count
* ✅ Rating distribution
* ✅ Users who rated the store
* ✅ Change password
* ✅ Logout

## Validation

* ✅ Name length
* ✅ Address length
* ✅ Password rules
* ✅ Email format
* ✅ Rating 1–5

## AI Assistant

* ✅ Role-based AI access
* ✅ Admin system-level queries
* ✅ Store Owner store-specific queries
* ✅ Controlled database tools
* ✅ AI fallback behavior
* ✅ Confirmation for supported modifying actions

---

# 📸 Application Screenshots

## 🔐 Login Page

![Login Page](./screenshots/login-page.png)

---

## 👨‍💼 Admin Dashboard

![Admin Dashboard](./screenshots/admin-dashboard.png)

---

## 👤 Normal User — Store Listings

![Normal User Store Listings](./screenshots/user-store-listings.png)

---

## 🏪 Store Owner Dashboard

![Store Owner Dashboard](./screenshots/owner-dashboard.png)

---

# 🎨 UI Highlights

The application includes a modern, interactive interface designed for usability and presentation.

### Authentication

* Modern login layout
* Responsive registration form
* Password visibility controls
* Validation feedback
* Loading states

### Admin

* Interactive KPI cards
* Search and filtering
* Sortable tables
* Quick actions
* User detail views
* Store management

### Normal User

* Interactive store cards
* Search
* Sorting
* Star-based rating interface
* Rating modification
* Feedback notifications

### Store Owner

* Store performance cards
* Average rating visualization
* Rating distribution
* Rater information table

### AI Assistant

* Floating assistant launcher
* Interactive chat panel
* Suggested prompts
* Role-specific responses
* Confirmation actions
* Controlled data access

---

# 🧠 Interview Topics Demonstrated

This project demonstrates practical knowledge of:

* React.js
* React Router
* Component-based architecture
* Tailwind CSS
* REST APIs
* Express.js
* Middleware
* JWT authentication
* bcrypt password hashing
* Role-based authorization
* PostgreSQL
* Prisma ORM
* Relational database design
* CRUD operations
* Search
* Filtering
* Sorting
* Validation
* Error handling
* Responsive UI design
* AI service integration
* Backend tool-based AI architecture
* Secure data access

---

# 🚧 Future Improvements

Possible future enhancements:

* Cloud deployment
* Advanced rating analytics
* Rating trend charts
* Email notifications
* Store categories
* Review/comment system
* Audit logs
* Automated testing
* CI/CD pipeline
* Advanced AI action workflows

---

# 📌 Project Status

**Status: Completed**

The project implements the required Roxiler Store Rating System functionality and includes additional UI/UX and AI Assistant enhancements.

---

# 🎯 Challenge Scope

The implementation covers the required:

* React.js frontend
* Express.js backend
* PostgreSQL database
* ADMIN role
* USER role
* STORE_OWNER role
* 1–5 store ratings
* Search
* Filtering
* Sorting
* Validation
* Role-based access
* Store management
* User management
* Store-owner analytics

---

# 👨‍💻 Author

**Shivam Vinod Chaudhari**

MCA Student
Full-Stack Developer | AI/ML Enthusiast

---

## ⭐ Built With

**React.js • Vite • Tailwind CSS • Express.js • PostgreSQL • Prisma • JWT • bcryptjs • AI Assistant**
