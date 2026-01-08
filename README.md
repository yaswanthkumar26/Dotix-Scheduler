Here is the complete, professional `README.md` file tailored exactly to your project and the assignment requirements.

You can **copy and paste** this entire block directly into your `README.md` file in VS Code.

```markdown
# 🚀 Dotix Job Scheduler & Automation System

A full-stack job scheduling system developed as part of the Dotix Technologies Skill Test. This application allows users to create tasks, visualize them on a dashboard, simulate background processing, and trigger real-time external webhooks upon completion.

---

## 🛠 Tech Stack

* **Frontend:** Next.js 14 (App Router), Tailwind CSS, Lucide React (Icons), Axios.
* **Backend:** Node.js, Express.js.
* **Database:** MySQL (via XAMPP).
* **Tools:** Postman (API Testing), Webhook.site (Integration Testing).

---

## 📐 System Architecture

The application follows a modular MVC-style architecture:

1.  **Client (Frontend):** A Next.js dashboard that fetches job status and submits new tasks via REST API.
2.  **Server (Backend):** An Express.js server that handles business logic, validates inputs, and manages the database connection.
3.  **Job Runner (Simulation):** A logic engine that:
    * Updates job status to `running`.
    * Simulates a 3-second delay (background processing).
    * Updates status to `completed`.
    * **Triggers an outbound Webhook** to an external URL.
4.  **Database:** MySQL storage for job persistence.

---

## 🗄️ Database Schema

The project uses a MySQL relational database with the following schema:

```sql
CREATE TABLE jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  taskName VARCHAR(255) NOT NULL,
  payload JSON,
  priority ENUM('Low', 'Medium', 'High') NOT NULL DEFAULT 'Medium',
  status ENUM('pending', 'running', 'completed', 'failed') NOT NULL DEFAULT 'pending',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

```

---

## 🔌 API Documentation

| Method | Endpoint | Description |
| --- | --- | --- |
| **GET** | `/jobs` | Fetches all jobs sorted by creation time (newest first). |
| **POST** | `/jobs` | Creates a new job. Body: `{ "taskName": "...", "priority": "...", "payload": {...} }` |
| **POST** | `/run-job/:id` | Triggers the job execution simulation and fires the webhook. |

---

## ⚙️ Setup Instructions

### Prerequisites

* Node.js installed.
* XAMPP (or any MySQL instance) running.

### 1. Backend Setup

```bash
cd backend
npm install

```

* Create a `.env` file in the `backend` folder:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=dotix_job_scheduler
PORT=5000

```


* Start the server:
```bash
npm run dev

```



### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev

```

* Open `http://localhost:3000` in your browser.

---

## 🎣 Webhook Integration

When a job completes, the backend sends a `POST` request to the configured Webhook URL.

**Payload sent to Webhook:**

```json
{
  "id": 1,
  "taskName": "Send Email",
  "status": "completed",
  "priority": "High",
  "payload": "{\"email\": \"test@example.com\"}",
  "createdAt": "2026-01-08T10:00:00.000Z",
  "updatedAt": "2026-01-08T10:00:03.000Z"
}

```

---

## 🤖 AI Usage Log (Assignment Requirement)

*In compliance with the assignment policy, the following AI tools were used to assist in development:*

| AI Tool | Model | Area | Description of Usage |
| --- | --- | --- | --- |
| **Gemini** | 2.0 | **Backend** | Generated the initial `server.js` boilerplate and MySQL connection logic (`db.js`). |
| **Gemini** | 2.0 | **Debugging** | Diagnosed XAMPP "Apache Port 80 in use" error and provided the fix to enable phpMyAdmin. |
| **Gemini** | 2.0 | **Frontend** | Assisted in refactoring Next.js TypeScript code (`page.tsx`) to standard JavaScript (`page.js`) for rapid development. |
| **Gemini** | 2.0 | **Docs** | Generated the structure and content for this README file. |

---

## 📸 Screenshots

### 1. Dashboard View
![Dashboard view](<screenshots/Dashboard.png>)


### 2. Webhook Success

![Webhook view](<screenshots/Webhook.png>)
```

```