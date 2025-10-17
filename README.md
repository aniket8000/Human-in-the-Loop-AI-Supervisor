### 1. Human-in-the-Loop AI Support System

A system that simulates an AI receptionist capable of handling customer calls and queries.
It uses LiveKit to simulate real phone interactions — the AI answers when it knows the response, and if it doesn’t, it escalates the question to a human supervisor.
Once the supervisor provides the answer, the AI automatically updates its internal knowledge base and learns for the future.

The goal is to demonstrate a reliable, self-learning workflow with clean architecture, modular design, and a clear data lifecycle from escalation to learning.

---

### 2. Features

- LiveKit Voice Simulation — Simulates AI voice calls with dynamic responses

- AI Agent Logic — Handles known queries and escalates unknown ones

- Supervisor Dashboard — Simple React interface to view and resolve help requests

- Knowledge Base — Auto-updates with learned answers after supervisor input

- Timeout Worker — Automatically marks stale requests as unresolved

- REST API — Modular endpoints for AI, help requests, and supervisor actions

- Local SQLite Database — Lightweight, portable, and easy to scale

- Error Handling & Logging — Designed for reliability without manual babysitting

---

### 3. Getting Started

#### Follow these steps to set up the backend and frontend locally.

#### a. Backend Setup

```bash
cd backend
npm install
npm run migrate
npm start
```

Backend runs on:
http://localhost:4000

- Environment file (.env):

```bash
PORT=4000
REQUEST_TIMEOUT_SECONDS=300
TIMEOUT_CHECK_INTERVAL_SECONDS=60
```

#### b. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
http://localhost:5173


#### c. LiveKit Voice Agent Setup

```bash
cd livekit-demo
npm install
```

Environment file(.env):
```bash
LIVEKIT_URL=wss://your-project.livekit.cloud
LIVEKIT_API_KEY=your_api_key_here
LIVEKIT_API_SECRET=your_secret_here
BACKEND_URL=http://localhost:4000/api/ai/receive-call
```

Run the simulated voice agent:
```bash
node voiceAgent.js
```
This script :

- Connects to your LiveKit cloud project.

- Simulates an AI agent receiving a voice call.

- Responds automatically if the question exists in the knowledge base.

- Escalates to the backend (creates a help request) if it doesn’t know the answer.


---

### 4. API Testing (Postman URLs)

#### a. Health Check

- (GET) http://localhost:4000/health

```bash
{ "ok": true, "now": "2025-10-17T..." }
```

#### b. Simulate Incoming Call

- (POST) http://localhost:4000/api/ai/receive-call

```bash
{
  "customerName": "Alice",
  "question": "Do you offer beard trimming?"
}
```

#### AI Behavior:

- Replies: “Let me check with my supervisor and get back to you.”

- Creates a pending help request

- Simulates supervisor notification via console

#### c. Resolve Help Request

- (POST) http://localhost:4000/api/help-requests/<requestId>/resolve

```bash
{
  "resolution_note": "Yes, we provide beard trimming for men.",
  "supervisor": "supervisor@example.com"
}
```

- Marks request as resolved

- Updates the knowledge base

- Logs a follow-up message in console

#### d. Mark Request as Unresolved

- (POST) http://localhost:4000/api/help-requests/<requestId>/unresolve

```bash
{ "note": "timed_out" }
```

#### e. View Knowledge Base

- (GET) http://localhost:4000/api/knowledge

```bash
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "question_text": "Do you offer beard trimming?",
      "answer_text": "Yes, we provide beard trimming for men.",
      "usage_count": 1
    }
  ]
}
```

---

### 5. Design Notes

#### a. Architecture : Modular two-tier setup — backend (API + worker) and frontend (React dashboard) with LiveKit voice integration.

#### b. AI Logic : LiveKit agent simulates calls, checks knowledge base, and escalates unknown queries.

#### c. Help Request Lifecycle : Requests move through Pending → Resolved → Unresolved with clear DB tracking.

#### d. Supervisor Flow : Dashboard enables quick viewing, answering, and management of escalations.

#### e. Learning Mechanism : Supervisor responses automatically update and expand the knowledge base.

#### f. Timeout Handling : Background worker auto-marks stale requests as unresolved.

#### g. Scalability : SQLite schema designed for easy migration to PostgreSQL or DynamoDB.

#### h. Error Handling : Centralized logging and graceful failure ensure reliability without manual intervention.

---

### 6. Demo Flow

#### a. Start both backend and frontend servers.

##### b. Run the LiveKit voice agent (node voiceAgent.js) to simulate an incoming customer call.

#### c. The AI answers if it knows the query; otherwise, it creates a pending help request.

#### d. Open the frontend → check the Pending Requests section.

#### e. Resolve the request by submitting the supervisor’s answer.

#### f. The AI automatically follows up and updates the knowledge base.

#### g. Open Learned Answers → confirm the new entry was saved successfully.

---

### 7. Tech Stack

##### Backend: Node.js, Express, Knex, SQLite

##### Frontend: React, Vite

##### Voice Layer: LiveKit SDK

##### Other: Joi (validation), Morgan (logging), dotenv (config)
