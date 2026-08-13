from pydantic import BaseModel, Field
from typing import List, Optional

# ==========================================
# 1. INPUT SCHEMA (User Data sent to API)
# ==========================================
class UserProfileInput(BaseModel):
    monthly_takehome: float = Field(..., description="Monthly take-home salary in INR (after EPF/TDS)", example=180000.0)
    monthly_fixed_expenses: float = Field(..., description="Fixed expenses (Rent, EMI, Utilities, Food) in INR", example=70000.0)
    current_liquid_savings: float = Field(..., description="Current liquid savings/FDs in INR", example=200000.0)
    rsu_vesting_annual_usd: float = Field(default=0.0, description="Annual USD RSUs vesting value", example=10000.0)
    risk_tolerance: str = Field(default="MODERATE", description="LOW, MODERATE, or HIGH", example="MODERATE")
    primary_goal: str = Field(default="WEALTH_CREATION", description="WEALTH_CREATION, FIRE, BUY_HOUSE_3YRS, EMERGENCY_FUND", example="WEALTH_CREATION")
    user_query: str = Field(..., description="User's custom question or financial goal description", example="How should I allocate my ₹1.1L monthly surplus and what do I do with my upcoming RSU vest?")

# ==========================================
# 2. DASHBOARD SCHEMAS (Powers Right UI Panel)
# ==========================================
class AssetAllocation(BaseModel):
    category: str = Field(..., description="Asset class name (e.g., Nifty 50 Index Fund)")
    percentage: float = Field(..., description="Percentage of surplus allocated (0 to 100)")
    recommended_monthly_amount: float = Field(..., description="Exact monthly amount in INR")
    ticker: Optional[str] = Field(None, description="yfinance stock/ETF ticker e.g., NIFTYBEES.NS")
    current_price: Optional[float] = Field(None, description="Real-time price in INR")

class FinancialStrategyPayload(BaseModel):
    monthly_takehome: float = Field(default=0.0, description="Monthly take-home salary in INR")
    monthly_fixed_expenses: float = Field(default=0.0, description="Fixed monthly expenses in INR")
    monthly_investable_surplus: float = Field(..., description="Calculated Surplus (Income - Expenses)")
    emergency_fund_target: float = Field(..., description="Target 6x monthly expenses buffer")
    emergency_fund_current: float = Field(..., description="Current liquid savings")
    emergency_fund_status: str = Field(..., description="HEALTHY, BUILDING, or CRITICAL")
    horizon_recommendation: str = Field(..., description="LONG_TERM, SHORT_TERM, or HYBRID")
    recommended_min_starting_sip: float = Field(..., description="Minimum total monthly SIP recommendation")
    allocations: List[AssetAllocation] = Field(..., description="Breakdown of investment categories")
    rsu_strategy_summary: str = Field(..., description="Advice on foreign equity, tax on vest, concentration risk")
    tax_regime_recommendation: str = Field(..., description="Advice on New vs Old tax regime optimization")
    actionable_steps: List[str] = Field(..., description="Ordered 1-2-3 checklist for the engineer")

# ==========================================
# 3. AGENT EXECUTION STREAM (Powers Left UI Panel)
# ==========================================
class AgentExecutionStep(BaseModel):
    agent_name: str = Field(..., description="Profiler, Educator, MarketAnalyst, or Synthesizer")
    step_type: str = Field(..., description="THINKING, TOOL_CALL, or COMPLETED")
    message: str = Field(..., description="Human-readable live message describing what the agent is doing")
    payload: Optional[FinancialStrategyPayload] = Field(None, description="Present when step_type is COMPLETED")
