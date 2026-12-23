# ❄️ SilentChill
### AI-Powered Pharmaceutical Cold-Chain Monitoring & Decision Support System

SilentChill is an AI-powered decision-support platform designed to identify potential silent monitoring failures in pharmaceutical cold-chain operations using Machine Learning, Retrieval-Augmented Generation (RAG), and AI Agents.

The system combines predictive analytics with pharmaceutical guideline retrieval to help operators identify potential risks, access relevant Standard Operating Procedures (SOPs), and make informed decisions with human oversight.

---

## 🎯 Problem Statement

Pharmaceutical products such as vaccines, insulin, and other temperature-sensitive medicines require controlled storage and transportation conditions.

Traditional monitoring systems primarily depend on sensor readings and temperature alerts.

However, when sensors stop transmitting data or monitoring systems experience silent failures, operators may lose visibility into actual storage conditions.

SilentChill addresses this challenge by:
- Detecting potential silent monitoring failures using Machine Learning.
- Predicting risk from shipment sensor data.
- Retrieving relevant pharmaceutical guidelines using RAG.
- Coordinating AI-powered decision-support workflows using LangGraph.
- Supporting human review before operational decisions.

**Important:** A monitoring failure does not automatically indicate medicine spoilage. SilentChill provides risk assessment and decision support, not an automated determination of product safety.

---

## 🏗️ System Architecture

```text
                  USER / OPERATOR
                        |
                        v
                  React Frontend
                        |
                        v
                   FastAPI Backend
                        |
             -----------------------
             |          |          |
             v          v          v
          ML API      RAG API    Agent API
             |          |          |
             v          v          v
          XGBoost    Qdrant    LangGraph
             |          |          |
             v          v          v
        Risk Score  Retrieval   Workflow
                        |
                        v
                     Groq LLM
                        |
                        v
                SOP Recommendations
                        |
                        v
                  Human Review
```

---

## ✨ Key Features

### 1. Machine Learning Risk Prediction
- XGBoost classification model.
- Processes simulated pharmaceutical shipment sensor data.
- Identifies potential silent monitoring failures.
- Provides risk predictions for operational investigation.
- Model evaluation using classification metrics.

### 2. Retrieval-Augmented Generation (RAG)
- Pharmaceutical PDF document ingestion.
- Text chunking and embedding generation.
- Qdrant vector database.
- Dense vector retrieval.
- BM25 keyword retrieval.
- Hybrid retrieval using EnsembleRetriever.
- Contextual SOP question answering.

### 3. LangGraph AI Agent
- Stateful AI workflow orchestration.
- Multiple workflow nodes.
- Conditional routing.
- ML and RAG tool integration.
- Decision-support workflow with human oversight.

### 4. Backend API
- FastAPI application.
- Separate ML, RAG, and Agent API endpoints.
- Authentication modules.
- Database integration modules.

### 5. Frontend
- React and Vite.
- Risk prediction interface.
- AI agent interface.
- SOP assistant.
- Sign-in and sign-up interfaces.

---

## 🧠 Machine Learning Model

The SilentChill ML component uses XGBoost to identify potential silent failures from simulated shipment sensor data.

**Dataset:**
- 8,000 simulated records.
- 24 features.
- Binary classification task.

### Model Performance

Evaluation at a classification threshold of 0.30:

| Metric | Score |
|---|---:|
| Accuracy | 80.4% |
| Precision | 50.2% |
| Recall | 92.7% |
| F1-Score | 65.1% |
| ROC-AUC | 92.2% |

### Why Recall Matters

In cold-chain monitoring, failing to identify a potential monitoring failure can create operational risks.

The model prioritizes high recall to identify most actual failure cases.

However, the relatively lower precision means predictions require further investigation rather than being treated as confirmed failures.

---

## 📚 RAG Knowledge Base

The RAG pipeline retrieves relevant information from pharmaceutical regulatory and operational documents.

Knowledge sources include:

- WHO TRS 961 Annex 9.
- WHO TRS 1025 Annex 7.
- EU Good Distribution Practice (GDP) guidelines.
- DRAP pharmaceutical guidance documents.

### RAG Workflow

```text
PDF Documents
     |
     v
Document Loading
     |
     v
Text Chunking
     |
     v
HuggingFace Embeddings
     |
     v
Qdrant Vector Database
     |
     v
Hybrid Retrieval
     |
     v
Document Reranking
     |
     v
Groq LLM
     |
     v
Contextual SOP Answer
```

### Hybrid Retrieval

SilentChill combines:

- **Dense Retrieval:** Semantic similarity using vector embeddings.
- **Sparse Retrieval:** Keyword matching using BM25.

Both retrieval methods are combined using LangChain EnsembleRetriever.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Machine Learning | XGBoost, Scikit-learn |
| Generative AI | Groq LLM |
| RAG Framework | LangChain |
| AI Agent Framework | LangGraph |
| Vector Database | Qdrant |
| Embeddings | HuggingFace Sentence Transformers |
| Retrieval | BM25, Dense Retrieval |
| Backend | FastAPI |
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Database | SQL-based database integration |
| Containerization | Docker, Docker Compose |
| Version Control | Git, GitHub |

---

## 📂 Project Structure

```text
SilentChill/
│
├── backend/
│   ├── agent/
│   │   ├── agent.py
│   │   ├── edge.py
│   │   ├── graph.py
│   │   ├── node.py
│   │   └── state.py
│   │
│   ├── api/
│   │   ├── agentapi.py
│   │   ├── mlapi.py
│   │   └── ragapi.py
│   │
│   ├── auth/
│   ├── database/
│   ├── ml/
│   ├── pipeline/
│   ├── schemas/
│   ├── test/
│   ├── tool/
│   │
│   ├── config.py
│   ├── main.py
│   ├── requirements.txt
│   └── dockerfile
│
├── frontened/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── dockerfile
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Python 3.11
- Node.js and npm
- Docker Desktop
- Git
- Groq API key

### 1. Clone Repository

```bash
git clone https://github.com/AliJamil2002/Silentchill.git

cd Silentchill
```

### 2. Backend Setup

```bash
cd backend

python -m venv .venv
```

Activate environment:

**macOS / Linux**

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Environment Variables

Create a `.env` file using the environment variable names expected by your backend configuration.

For example:

```env
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
```

Never commit API keys or other secrets to GitHub.

### 4. Run Backend

From the backend directory:

```bash
uvicorn main:app --reload
```

### 5. Run Frontend

Open another terminal:

```bash
cd frontened

npm install

npm run dev
```

### 6. Docker

From the project root:

```bash
docker compose up --build
```

Make sure the environment variables and required services are configured before starting the application.

---

## 🔌 API Endpoints

| Endpoint | Description |
|---|---|
| `GET /ml/health` | ML service health check |
| `POST /ml/predict` | Silent failure risk prediction |
| `POST /rag/ask` | Pharmaceutical SOP question answering |
| `POST /agent/chat` | LangGraph agent interaction |

Interactive API documentation is available through FastAPI's Swagger UI when the backend is running:

`/docs`

---

## 🎓 Learning Outcomes

This project provided practical experience in:

- Developing and evaluating Machine Learning models.
- Building production-oriented RAG pipelines.
- Implementing hybrid information retrieval.
- Working with vector databases.
- Designing stateful AI agent workflows.
- Developing REST APIs using FastAPI.
- Integrating React with AI backends.
- Containerizing applications using Docker.
- Building AI-powered decision-support systems.

---

## 🔮 Future Improvements

- Automated GitHub Actions CI/CD pipeline.
- Improved ML model monitoring.
- More comprehensive automated testing.
- Enhanced explainability for ML predictions.
- Production deployment.
- Improved authentication and authorization.
- Real-time sensor data integration.

---

## 👨‍💻 Author

**Ali Jamil**

AI Engineer | Generative AI | Machine Learning

BS Computer Science  
Lahore Garrison University

GitHub: AliJamil2002

---

## ⚠️ Disclaimer

SilentChill is an educational and portfolio project using simulated sensor data.

It is intended for research, experimentation, and decision-support demonstration. It is not a validated pharmaceutical monitoring system and must not replace qualified personnel, approved procedures, or regulatory requirements.
