from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agent import TransactionAgent

app = FastAPI(title="AI-Wallet Assistant API")

# Setup CORS for React (port 5173 is Vite default)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

agent = TransactionAgent()

class AnalyzeRequest(BaseModel):
    text: str

class ChatRequest(BaseModel):
    question: str

@app.post("/analyze")
async def analyze_tx(payload: AnalyzeRequest):
    return agent.analyze(payload.text)

@app.post("/chat")
async def chat_with_ai(payload: ChatRequest):
    answer = agent.chat(payload.question)
    return {"answer": answer}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)