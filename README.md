# Smart Study Planner

A full-stack MERN study scheduling application for students to manage personal study sessions, reminders and daily progress.

## Features

- Student registration and JWT login
- Protected study-session CRUD operations
- User-specific session ownership
- Due Now, Overdue, Upcoming and Completed reminders
- Daily progress and completed-study-minute summaries
- Responsive dashboard, session list and forms

## Technologies

- React, Vite, React Router
- Node.js, Express
- MongoDB and Mongoose
- bcrypt and JSON Web Tokens

## Folder Structure

```text
smart-study-planner/
├── client/
├── server/
├── .gitignore
└── README.md
```

## Database Models

**User:** name, email, password  
**StudySession:** subject, topic, studyDate, duration, reminderTime, status, user

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a student |
| POST | `/api/auth/login` | Authenticate and receive a JWT |
| GET | `/api/auth/me` | Get the authenticated student |
| GET | `/api/sessions` | List the student's sessions |
| POST | `/api/sessions` | Create a session |
| GET | `/api/sessions/:id` | Get a student-owned session |
| PUT | `/api/sessions/:id` | Update a student-owned session |
| DELETE | `/api/sessions/:id` | Delete a student-owned session |
| PATCH | `/api/sessions/:id/status` | Change Pending/Completed status |

## Environment Variables

Copy `server/.env.example` to `server/.env` and configure:

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`

Copy `client/.env.example` to `client/.env` and configure:

- `VITE_API_URL`

Never commit `.env` files or credentials.

### MongoDB Atlas setup

1. Create a free MongoDB Atlas project and database cluster.
2. Add your current IP address in **Network Access**.
3. Create a database user under **Database Access**.
4. In Atlas, open **Connect** → **Drivers**, copy the connection string, and replace `<username>`, `<password>` and `<database>` placeholders locally.
5. Add that connection string only to `server/.env` as `MONGO_URI`.
6. Add a long random value to `server/.env` as `JWT_SECRET`.
7. Keep `PORT=5000` and `CLIENT_URL=http://localhost:5173` for local development.

## Installation

```bash
cd server
npm install
npm run dev

cd ../client
npm install
npm run dev
```

Create a MongoDB Atlas cluster or use a local MongoDB instance. Set `MONGO_URI` and `JWT_SECRET` before starting the backend.

## Postman Testing

Test registration, duplicate registration, login, invalid credentials, missing/invalid JWT, session CRUD, status changes and access to another student's session.

Send protected requests with:

```text
Authorization: Bearer <token>
```

## Deployment

- Deploy the server on a Node.js hosting platform and provide `MONGO_URI`, `JWT_SECRET`, `PORT` and `CLIENT_URL`.
- Deploy the Vite build as a static site and provide `VITE_API_URL`.
- Allow the deployed frontend origin in CORS.

## AI-Assisted Development

Example prompts used:

1. "Generate validated Mongoose schemas for a study user and study sessions."
2. "Debug JWT middleware and add ownership checks for session routes."
3. "Create a responsive React dashboard with progress cards and reminder badges."

All generated code was manually reviewed and adjusted for validation, ownership, responsive behaviour and local reminder rules.
