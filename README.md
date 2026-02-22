# 🤖 Spring AI Chat Application

A full-stack AI chat application built with **Spring Boot** (backend) and **React** (frontend), powered by **Groq AI** (Llama 3.3 70B).

---

## 📁 Project Structure

```
SpringAI/
├── springai-backend/     # Spring Boot REST API
└── springai/             # React Frontend
```

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 4.0.3 |
| AI | Spring AI + Groq (Llama 3.3 70B) |
| Frontend | React JSX |
| Language | Java 17+ |
| Build | Maven |

---

## ⚙️ Backend Setup

### Prerequisites
- Java 17+
- Maven
- Groq API Key → [console.groq.com](https://console.groq.com) (free)

### Configuration

Create `src/main/resources/application.properties`:

```properties
spring.application.name=springai
spring.ai.openai.api-key=YOUR_GROQ_API_KEY
spring.ai.openai.base-url=https://api.groq.com/openai
spring.ai.openai.chat.options.model=llama-3.3-70b-versatile
```

### Run Backend

```bash
cd springai-backend
./mvnw spring-boot:run
```

Server starts at: `http://localhost:8080`

---

## 🎨 Frontend Setup

### Prerequisites
- Node.js
- npm

### Run Frontend

```bash
cd springai
npm install
npm start
```

App starts at: `http://localhost:3000`

---

## 📡 API Reference

### POST `/ai/chat`

Send a question and get an AI response.

**Request:**
```json
{
    "question": "What is Java?"
}
```

**Response:**
```json
{
    "answer": "Java is a high-level, object-oriented programming language..."
}
```

**Test with Postman:**
```
Method: POST
URL:    http://localhost:8080/ai/chat
Body:   raw → JSON → { "question": "your question" }
```

---

## 🔐 Environment Variables (Optional)

Instead of hardcoding the API key, set it as an environment variable:

**IntelliJ IDEA:**
```
Run → Edit Configurations → Environment Variables
Name: SPRING_AI_OPENAI_API_KEY
Value: gsk_xxxxxxxxxxxx
```

**application.properties:**
```properties
spring.ai.openai.api-key=${SPRING_AI_OPENAI_API_KEY}
```

---

## ✨ Features

- 💬 Real-time AI chat powered by Llama 3.3 70B
- 🎨 Beautiful dark-themed React UI
- ⚡ Fast responses via Groq API
- 🔄 Typing indicator animation
- 📱 Responsive design
- 🛡️ Error handling with user-friendly messages

---

## 🛠️ Built By

**Prinxe304** — [github.com/Prinxe304](https://github.com/Prinxe304)
