# Meeting Scheduling Agent

A full-stack AI-powered meeting scheduling application that helps users coordinate meetings by analyzing availability and suggesting optimal time slots.

## Features

- **Multi-user authentication** with JWT
- **AI-powered scheduling** using OpenAI function calling
- **Timezone support** (default: Asia/Colombo)
- **Availability management**:
  - Weekly repeating availability
  - Date-specific overrides
  - Manual busy blocks
- **Chat interface** for natural language scheduling
- **Audit logs** for tracking agent decisions

## Tech Stack

**Frontend:**
- React + Vite (JavaScript)
- TailwindCSS
- shadcn/ui components

**Backend:**
- Node.js + Express
- SQLite + Prisma ORM
- JWT authentication (httpOnly cookies)
- OpenAI API for AI scheduling

## Project Structure

```
meeting-agent/
  frontend/          # React frontend
  backend/           # Express backend
  README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- OpenAI API key (get one at https://platform.openai.com)

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from example:
   ```bash
   cp .env.example .env
   ```

4. Edit `backend/.env` and add your keys:
   ```
   OPENAI_API_KEY=sk-your-actual-openai-key-here
   JWT_SECRET=your-random-secret-key-here
   DATABASE_URL="file:./dev.db"
   PORT=8000
   ```

5. Initialize database:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

6. Start the backend:
   ```bash
   npm run dev
   ```

   Backend will run at http://localhost:8000

### Frontend Setup

1. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   Frontend will run at http://localhost:5173

## Testing the Application

### Create Test Users

1. Open http://localhost:5173 in your browser
2. Register two test users:
   - User A: `alice@example.com` / `password123`
   - User B: `bob@example.com` / `password123`

### Set Availability

1. Login as User A
2. Go to Dashboard → Availability tab
3. Set weekly availability (e.g., Mon-Fri 9:00-17:00)
4. Add any busy blocks if needed

5. Logout and login as User B
6. Set their availability

### Schedule a Meeting

1. Login as User A
2. Go to Chat page
3. Type: "Schedule a 30 minute meeting with bob@example.com next week"
4. The AI agent will:
   - Ask for any missing details
   - Fetch both users' availability
   - Propose 3 optimal time slots
   - Allow you to confirm a slot

### View Logs

- Go to Logs page to see all agent tool calls and scheduling decisions
- Filter by date or search through conversation history

## Authentication Flow

- Uses **httpOnly cookies** for JWT tokens (more secure than localStorage)
- Token is automatically sent with each request
- Logout clears the cookie

## API Endpoints

### Auth
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user

### Availability
- `GET /availability/weekly` - Get weekly availability
- `POST /availability/weekly` - Create weekly availability
- `PUT /availability/weekly/:id` - Update weekly availability
- `DELETE /availability/weekly/:id` - Delete weekly availability
- `GET /availability/overrides` - Get date overrides
- `POST /availability/overrides` - Create date override
- `DELETE /availability/overrides/:id` - Delete date override

### Busy Blocks
- `GET /busy-blocks` - Get busy blocks
- `POST /busy-blocks` - Create busy block
- `DELETE /busy-blocks/:id` - Delete busy block

### Meetings
- `POST /schedule/propose` - AI proposes meeting slots
- `POST /schedule/confirm` - Confirm a meeting slot
- `GET /meetings` - Get user's meetings

### Chat
- `POST /chat` - Send message to AI agent (SSE streaming)

### Logs
- `GET /logs` - Get scheduling logs

## AI Tool Calling

The OpenAI assistant uses function calling to:
- `get_user_by_email(email)` - Find user by email
- `get_user_availability(userId, rangeStart, rangeEnd)` - Fetch availability
- `get_user_busy_blocks(userId, rangeStart, rangeEnd)` - Get busy times
- `propose_meeting_slots(userAId, userBId, durationMinutes, rangeStart, rangeEnd, preferences)` - Generate slots
- `confirm_meeting_slot(userAId, userBId, slotStart, slotEnd, durationMinutes, title)` - Create meeting

## Scheduling Algorithm

1. Converts all times to UTC using Luxon
2. Generates candidate slots in 15-minute increments
3. Filters by:
   - Weekly availability windows
   - Date-specific overrides
   - Busy blocks
4. Ranks by:
   - Earliest first
   - Business hours preference (9 AM - 5 PM)
5. Returns top 3 slots

## Security Notes

- OpenAI API key is **NEVER** exposed to frontend
- All API keys stored in `backend/.env` only
- JWT tokens use httpOnly cookies (protected from XSS)
- CORS configured for dev environment
- Passwords hashed with bcrypt

## Development

### Backend Development
```bash
cd backend
npm run dev  # Starts with nodemon
```

### Frontend Development
```bash
cd frontend
npm run dev  # Starts Vite dev server
```

## Troubleshooting

**Database issues:**
```bash
cd backend
npx prisma migrate reset
npx prisma generate
```

**Port conflicts:**
- Change `PORT` in `backend/.env`
- Update `VITE_API_URL` in frontend code if needed

**OpenAI errors:**
- Verify your API key is valid
- Check you have credits available
- Ensure key starts with `sk-`

## License

MIT
