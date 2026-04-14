# AI Debate 🤖🎙️

An interactive, real-time, full-stack application where users can spectate or participate in debates orchestrated and argued by AI personas. Built with modern web technologies, this project uses the Gemini AI model to act as debaters and moderators in real-time.

---

## ✨ Features

- **Real-Time Debate Arena:** Seamless, real-time websocket communication powered by Socket.io so you never miss a message or an AI response.
- **AI Personas:** Integrated with Google's Gemini AI to play the roles of **AI Pro**, **AI Cons**, and **Moderator**. 
- **Live AI Streaming:** Real-time generation of AI responses dynamically streamed in chunks into the chat bubbles.
- **Robust Authentication:** Secure user management and authentication handled through Clerk.
- **Containerized:** Fully deployable setup using Docker and Docker Compose for both client and server.

## 🛠️ Tech Stack

- **Frontend:** React, Vite (port 80 via Docker)
- **Backend:** Node.js, Express, Socket.io (port 3000)
- **Database:** MongoDB (via Prisma ORM)
- **Artificial Intelligence:** Google Gemini API
- **Authentication:** Clerk

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18+)
- [Docker](https://www.docker.com/) and Docker Compose
- A [MongoDB](https://www.mongodb.com/) cluster URI
- A [Clerk](https://clerk.com/) account for Auth keys
- A [Google Gemini](https://aistudio.google.com/) API Key

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd ai_debate
   ```

2. **Set up Environment Variables:**
   Create a `.env` file in the root directory. You can use the following template (make sure to replace placeholders with your actual keys):

   ```env
   PORT=3000
   DATABASE_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/ai_debate
   GEMINI_API_KEY=your_gemini_api_key
   
   CLERK_WEBHOOK_SIGNING_SECRET=your_clerk_webhook_secret
   CLERK_SECRET_KEY=your_clerk_secret_key
   CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   
   VITE_API_URL=http://localhost:3000/api
   VITE_SERVER_APP_URL=http://localhost:3000
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLIENT_APP_URL=http://localhost
   ```

### Running with Docker (Recommended)

1. Make sure Docker is running on your machine.
2. Build and start the containers directly from the project root:
   ```bash
   docker-compose up --build
   ```
3. The client application will be accessible at `http://localhost/` and the backend server at `http://localhost:3000/`.

### Running Manually

If you prefer to run the client and server manually during development:

**Server:**
```bash
cd server
npm install
npx prisma db push
npm run dev
```

**Client:**
```bash
cd client
npm install
npm run dev
```

## 📂 Project Structure

- `/client` - Contains the React + Vite frontend workspace.
- `/server` - Contains the Node.js + Express backend, Socket.io implementation, and Prisma schemas.
- `docker-compose.yaml` - Orchestration file to easily spin up the environment locally.

## 📄 License
This project is licensed under the MIT License.
