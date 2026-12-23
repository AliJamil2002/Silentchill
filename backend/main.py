from fastapi import FastAPI
from contextlib import asynccontextmanager
import joblib
from pathlib import Path
from api.mlapi import router as ml_router
from api.ragapi import router as rag_router
from pipeline.rag import get_rag_pipeline
from tool.mlmod import create_ml_tool
from tool.ragtool import create_rag_tool
from tool.tavilytool import search_cold_chain_information
from agent.agent import create_silentchill_graph
from pipeline.llm import get_llm
from api.agentapi import router as agent_router
from auth.signin import router as signin_router
from auth.signup import router as signup_router
from fastapi.middleware.cors import CORSMiddleware
from database.database import Base, engine
from database import model
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "ml" / "silentchill_model.pkl"

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Initializing PostgreSQL database", flush=True)

    Base.metadata.create_all(bind=engine)

    print("Database tables created successfully", flush=True)
    print("1: Loading ML model", flush=True)

    loaded = joblib.load(MODEL_PATH)

    print("STEP 1 COMPLETE: ML model loaded", flush=True)

    app.state.ml_model = loaded["model"]
    app.state.threshold = loaded["threshold"]

    print("STEP 2: Loading RAG pipeline", flush=True)

    app.state.rag_chain = get_rag_pipeline()

    print("STEP 2 COMPLETE: RAG pipeline loaded", flush=True)

    print("STEP 3: Creating ML tool", flush=True)

    app.state.ml_tool = create_ml_tool(
        model=app.state.ml_model,
        threshold=app.state.threshold
    )

    print("STEP 3 COMPLETE: ML tool created", flush=True)

    print("STEP 4: Preparing AI agent tools", flush=True)

    app.state.rag_tool = create_rag_tool(app.state.rag_chain)
    app.state.tavily_tool = search_cold_chain_information

    print("STEP 4A: Creating LLM", flush=True)

    llm = get_llm()

    print("STEP 4A COMPLETE: LLM created", flush=True)

    print("STEP 4B: Creating agent graph", flush=True)

    app.state.agent = create_silentchill_graph(
        llm=llm,
        ml_tool=app.state.ml_tool,
        rag_tool=app.state.rag_tool,
        web_tool=app.state.tavily_tool
    )

    print("STEP 4 COMPLETE: AI agent created", flush=True)

    print("ALL COMPONENTS LOADED SUCCESSFULLY", flush=True)

    yield
app = FastAPI(
    title="SilentChill API",
    lifespan=lifespan
)


app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:5173",

        "http://127.0.0.1:5173",

    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)
app.include_router(ml_router)
app.include_router(rag_router)
app.include_router(agent_router)
app.include_router(signup_router)
app.include_router(signin_router)
