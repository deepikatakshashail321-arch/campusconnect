# College Event Registration System

A full-stack project using HTML, CSS, JavaScript, Node.js, Express and MongoDB.

## Features
- Student sign-up and login
- Browse and search college events
- Register once per event and view/cancel own registrations
- Admin dashboard, event creation/deletion and registration list/search
- Password hashing with bcrypt and signed HTTP-only authentication cookie

## Requirements
- Node.js 18 or newer (20 LTS recommended)
- MongoDB local server OR a MongoDB Atlas connection string
- VS Code (recommended)

## Setup (Windows PowerShell)

1. Extract this project ZIP and open the `college-event-registration` folder in VS Code.
2. Open the VS Code terminal.
3. Install packages:

   ```powershell
   npm install
   ```

4. Create your environment file:

   ```powershell
   Copy-Item .env.example .env
   ```

5. Open `.env`. Set `MONGODB_URI`. For local MongoDB use:

   `mongodb://127.0.0.1:27017/college_event_db`

   For MongoDB Atlas, paste your Atlas connection string instead. Replace the username/password placeholders and URL-encode special characters in the password.

6. Change `JWT_SECRET` to a long random private value. Change the admin email and password too.

7. Create the first admin account:

   ```powershell
   npm run create-admin
   ```

8. Start the server:

   ```powershell
   npm run dev
   ```

   Or use `npm start`.

9. Open `http://localhost:5000` in your browser.

## First-time use
- Admin: sign in using `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`, then open the admin dashboard at `/admin.html` and publish events.
- Student: create an account at `/register.html`, browse events, and register.
- Admin can review all registrations at `/admin.html`.

## Main pages
- `/` - home page
- `/register.html` - student sign-up
- `/login.html` - student/admin login
- `/events.html` - event listing
- `/my-registrations.html` - logged-in student's registrations
- `/admin.html` - admin dashboard

## MongoDB collections
Mongoose creates these collections automatically:
- `users`
- `events`
- `registrations`

## API overview
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create student |
| POST | `/api/auth/login` | Public | Login |
| POST | `/api/auth/logout` | Public | Logout |
| GET | `/api/auth/me` | Logged in | Current user |
| GET | `/api/events` | Public | List events |
| GET | `/api/events/:id` | Public | Event details |
| POST | `/api/events` | Admin | Create event |
| PUT | `/api/events/:id` | Admin | Update event |
| DELETE | `/api/events/:id` | Admin | Delete event |
| POST | `/api/registrations/:eventId` | Student | Register for event |
| GET | `/api/registrations/mine/list` | Logged in | Own registrations |
| PATCH | `/api/registrations/:id/cancel` | Owner | Cancel own registration |
| GET | `/api/admin/dashboard` | Admin | Dashboard counts |
| GET | `/api/admin/registrations` | Admin | All registrations |

## Important notes
- Public sign-up always creates a `student`; users cannot select or assign themselves the `admin` role.
- Never commit `.env` or share your admin password/JWT secret.
- This is a student project starter. Before production deployment, add rate limiting, CSRF protection appropriate to your deployment, stronger audit logging, email verification, and transactional capacity enforcement. If deploying behind HTTPS, set `NODE_ENV=production`.
- The event capacity check is a basic application-level check. For high-traffic production use, enforce capacity atomically with a transaction or another concurrency-safe design.
