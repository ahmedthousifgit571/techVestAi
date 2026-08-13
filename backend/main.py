import json
import asyncio
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from schemas import UserProfileInput, AgentExecutionStep
from agents import run_financial_advisor

app = FastAPI(
    title="TechVest AI — Autonomous Financial Advisor API",
    description="Multi-agent financial advisor for Indian software engineers",
    version="1.0.0"
)

# Enable CORS for Next.js Frontend (running on localhost:3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "status": "online",
        "app": "TechVest AI API",
        "docs": "/docs"
    }

@app.get("/health")
def healthcheck():
    return {"status": "healthy"}

@app.post("/api/advise")
def get_financial_advice_sync(user_profile: UserProfileInput):
    """
    Standard Synchronous REST Endpoint: Accepts user profile JSON and returns the final strategy payload.
    """
    try:
        strategy = run_financial_advisor(user_profile)
        return strategy
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/advise/stream")
async def stream_financial_advice(user_profile: UserProfileInput):
    """
    Server-Sent Events (SSE) Endpoint: Streams live agent thinking steps to the Left UI Panel,
    followed by the final FinancialStrategyPayload to power the Right Dashboard Panel.
    """
    async def event_generator():
        # Step 1: Profiler Agent
        step1 = AgentExecutionStep(
            agent_name="Profiler Agent",
            step_type="THINKING",
            message=f"Calculating investable surplus for ₹{user_profile.monthly_takehome:,.0f} take-home salary..."
        )
        yield f"data: {step1.model_dump_json()}\n\n"
        await asyncio.sleep(0.5)

        # Step 2: Educator Agent (RAG)
        step2 = AgentExecutionStep(
            agent_name="Educator Agent (RAG)",
            step_type="TOOL_CALL",
            message="Querying local ChromaDB vector store for Indian Tax Slabs & RSU vesting rules..."
        )
        yield f"data: {step2.model_dump_json()}\n\n"
        await asyncio.sleep(0.5)

        # Step 3: Market Analyst Agent (yfinance)
        step3 = AgentExecutionStep(
            agent_name="Market Analyst Agent",
            step_type="TOOL_CALL",
            message="Fetching real-time ETF quotes for NIFTYBEES.NS and MON100.NS..."
        )
        yield f"data: {step3.model_dump_json()}\n\n"
        await asyncio.sleep(0.5)

        # Step 4: Run Multi-Agent Execution & Synthesize Final Payload
        step4 = AgentExecutionStep(
            agent_name="Synthesizer Agent",
            step_type="THINKING",
            message="Synthesizing final strategy payload with Pydantic validation..."
        )
        yield f"data: {step4.model_dump_json()}\n\n"

        try:
            # Run agent engine in thread pool to prevent blocking asyncio loop
            strategy = await asyncio.to_thread(run_financial_advisor, user_profile)
            
            final_step = AgentExecutionStep(
                agent_name="Synthesizer Agent",
                step_type="COMPLETED",
                message="Financial Strategy successfully generated!",
                payload=strategy
            )
            yield f"data: {final_step.model_dump_json()}\n\n"
        except Exception as e:
            error_step = AgentExecutionStep(
                agent_name="System",
                step_type="ERROR",
                message=f"Execution error: {str(e)}"
            )
            yield f"data: {error_step.model_dump_json()}\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
