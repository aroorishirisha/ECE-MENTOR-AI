# ECE Mentor AI

**Tagline:** Making Electronics Easy to Learn.

## 🎯 Overview

ECE Mentor AI is a comprehensive learning platform designed to help students master Electronics and Communication Engineering concepts through interactive modules, AI tutoring, simulations, and placement preparation.

## ✨ Features

- 📚 **Subject-wise Learning Modules** - Organized curriculum by topics
- 🤖 **AI Tutor for Doubts** - Real-time assistance on complex concepts
- ⚡ **Circuit Simulator** - Build and test circuits virtually
- 🔲 **Block Diagram Generator** - Create system block diagrams
- 📊 **Quiz & Progress Tracking** - Assess learning with adaptive quizzes
- 📖 **Previous Year Questions (PYQs)** - Study with explanations
- 💼 **Placement Preparation** - Interview prep and aptitude training
- 🧪 **Virtual Lab Experiments** - Conduct simulations safely
- 💬 **Viva Preparation** - Oral examination practice
- 🌐 **Multilingual Explanations** - Support for multiple languages

## 📁 Project Structure

```
ece-mentor-ai/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── config.py
│   ├── models/
│   ├── routes/
│   └── utils/
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md
├── ml_models/
│   ├── ai_tutor/
│   ├── question_generator/
│   └── progress_analyzer/
├── database/
│   ├── schema.sql
│   └── migrations/
├── docs/
├── tests/
├── .env.example
├── docker-compose.yml
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Python 3.9+
- Node.js 16+
- PostgreSQL 12+
- Docker & Docker Compose

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/aroorishirisha/ece-mentor-ai.git
   cd ece-mentor-ai
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Setup Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure Environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Run with Docker:**
   ```bash
   docker-compose up -d
   ```

## 📖 Documentation

- [Backend Documentation](./docs/BACKEND.md)
- [Frontend Documentation](./docs/FRONTEND.md)
- [API Reference](./docs/API.md)
- [Database Schema](./docs/DATABASE.md)

## 🔧 Technology Stack

- **Backend:** Flask/FastAPI, Python
- **Frontend:** React, TypeScript, Tailwind CSS
- **Database:** PostgreSQL
- **ML:** TensorFlow, PyTorch, Scikit-learn
- **Deployment:** Docker, Kubernetes

## 📝 License

MIT License - See LICENSE file for details

## 👥 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) first.

## 📧 Contact

For queries, reach out to: support@ecementarai.com
