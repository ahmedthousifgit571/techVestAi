import os
import json
import re
import yfinance as yf
from dotenv import load_dotenv
from agno.agent import Agent
from agno.models.groq import Groq
from knowledge_base import search_knowledge_base
from schemas import UserProfileInput, FinancialStrategyPayload, AssetAllocation

# Load Environment Variables (.env for GROQ_API_KEY)
load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

# ==========================================
# 1. DETERMINISTIC PYTHON MATH PROFILER
# ==========================================
def parse_numbers_from_query(query: str, default_income: float, default_expenses: float) -> tuple[float, float]:
    """
    Extracts monthly income and expenses if the user explicitly provided numbers in their typed query.
    Examples:
    - "i earn 35000 monthly and my expenses for the month is 20000" -> income: 35000, expenses: 20000
    - "salary 1.5l, spend 50k" -> income: 150000, expenses: 50000
    """
    if not query:
        return default_income, default_expenses

    text = query.lower().replace(',', '')

    parsed_income = None
    parsed_expenses = None

    # Patterns for income/salary/earn
    income_pats = [
        r'(?:earn|earning|salary|income|take-?home|make|get)\D*?(\d+(?:\.\d+)?)\s*(k|l|lakh|lakhs)?',
        r'(\d+(?:\.\d+)?)\s*(k|l|lakh|lakhs)?\s*(?:monthly|take-?home|salary|income|earn)'
    ]
    for pat in income_pats:
        m = re.search(pat, text)
        if m:
            val = float(m.group(1))
            unit = (m.group(2) or '').lower()
            if unit == 'k': val *= 1000
            elif unit in ('l', 'lakh', 'lakhs'): val *= 100000
            if val >= 1000:
                parsed_income = val
                break

    # Patterns for expenses/fixed/spend
    expense_pats = [
        r'(?:expense|expenses|fixed|spend|spending|cost)\D*?(\d+(?:\.\d+)?)\s*(k|l|lakh|lakhs)?',
        r'(\d+(?:\.\d+)?)\s*(k|l|lakh|lakhs)?\s*(?:expense|expenses|fixed|spend|cost)'
    ]
    for pat in expense_pats:
        m = re.search(pat, text)
        if m:
            val = float(m.group(1))
            unit = (m.group(2) or '').lower()
            if unit == 'k': val *= 1000
            elif unit in ('l', 'lakh', 'lakhs'): val *= 100000
            if val > 0:
                parsed_expenses = val
                break

    final_income = parsed_income if parsed_income is not None else default_income
    final_expenses = parsed_expenses if parsed_expenses is not None else default_expenses

    return final_income, final_expenses


def calculate_financial_metrics(user_profile: UserProfileInput) -> dict:
    """
    Deterministic Python math function to compute exact financial health metrics.
    Parsed from query if custom numbers are given, ensuring 100% mathematical precision.
    """
    takehome, expenses = parse_numbers_from_query(
        user_profile.user_query,
        user_profile.monthly_takehome,
        user_profile.monthly_fixed_expenses
    )

    # 1. Monthly Investable Surplus = Takehome - Fixed Expenses
    surplus = max(0.0, takehome - expenses)
    
    # 2. Emergency Fund Target (6 months of fixed expenses)
    emergency_target = expenses * 6.0
    emergency_current = min(user_profile.current_liquid_savings, emergency_target)
    
    # 3. Determine Emergency Fund Health Status
    if emergency_current >= emergency_target:
        emergency_status = "HEALTHY"
    elif emergency_current >= (emergency_target * 0.5):
        emergency_status = "BUILDING"
    else:
        emergency_status = "CRITICAL"
        
    return {
        "monthly_takehome": takehome,
        "monthly_fixed_expenses": expenses,
        "monthly_investable_surplus": surplus,
        "emergency_fund_target": emergency_target,
        "emergency_fund_current": emergency_current,
        "emergency_fund_status": emergency_status
    }

# ==========================================
# 2. LIVE MARKET DATA TOOL (yfinance)
# ==========================================
def get_live_market_quotes() -> str:
    """
    Tool: Fetches real-time prices for key Indian ETFs (NIFTYBEES, MON100, JUNIORBEES).
    """
    tickers = {
        "NIFTYBEES.NS": "Nifty 50 Index ETF",
        "MON100.NS": "Nasdaq 100 ETF (INR)",
        "JUNIORBEES.NS": "Nifty Next 50 ETF"
    }
    
    quotes_summary = []
    for ticker, name in tickers.items():
        try:
            data = yf.Ticker(ticker)
            price = data.fast_info.last_price
            quotes_summary.append(f"{name} ({ticker}): ₹{price:.2f}")
        except Exception as e:
            quotes_summary.append(f"{name} ({ticker}): Price unavailable ({str(e)})")
            
    return "\n".join(quotes_summary)

# ==========================================
# 3. AGENT INITIALIZATION
# ==========================================
def create_financial_advisor_agent() -> Agent:
    """
    Initializes the Agno Agent with Groq (Llama-3.3-70b), RAG search tool, and yfinance market tool.
    """
    agent = Agent(
        name="TechVest Financial Advisor",
        model=Groq(id="llama-3.3-70b-versatile", api_key=GROQ_API_KEY),
        tools=[search_knowledge_base, get_live_market_quotes],
        instructions=[
            "You are TechVest AI, an expert autonomous financial advisor specifically for software engineers in India.",
            "Always follow these steps to build the financial strategy:",
            "1. USE PRE-CALCULATED MATH METRICS: Use the provided surplus, emergency fund target, and status directly.",
            "2. RAG KNOWLEDGE BASE SEARCH: ALWAYS call search_knowledge_base tool to look up tax rules, RSU taxation, ESPP, and index fund rules.",
            "3. LIVE MARKET QUOTES: ALWAYS call get_live_market_quotes tool to get real-time prices for NIFTYBEES.NS and MON100.NS.",
            "4. ASSET ALLOCATION RULE OF THUMB:",
            "   - If emergency fund deficit exists, allocate 15-25% of surplus to Emergency Buffer / Arbitrage Fund.",
            "   - Allocate 45-55% of surplus to Large Cap Nifty 50 (NIFTYBEES.NS).",
            "   - Allocate 15-25% to Global Tech (MON100.NS).",
            "   - Allocate remaining to NPS / Tax Saver if relevant.",
            "5. RSU ADVICE: Advise user on foreign equity (Schedule FA reporting, perquisite tax at vest, sell-on-vest strategy to avoid single-stock concentration risk).",
            "6. OUTPUT FORMAT REQUIREMENT:",
            "Your FINAL output must be ONLY a raw valid JSON object without markdown triple backticks matching this structure:",
            "{\n"
            '  "monthly_takehome": float,\n'
            '  "monthly_fixed_expenses": float,\n'
            '  "monthly_investable_surplus": float,\n'
            '  "emergency_fund_target": float,\n'
            '  "emergency_fund_current": float,\n'
            '  "emergency_fund_status": "HEALTHY" | "BUILDING" | "CRITICAL",\n'
            '  "horizon_recommendation": "LONG_TERM" | "SHORT_TERM" | "HYBRID",\n'
            '  "recommended_min_starting_sip": float,\n'
            '  "allocations": [\n'
            '    {\n'
            '      "category": "Nifty 50 Index Fund",\n'
            '      "percentage": 50.0,\n'
            '      "recommended_monthly_amount": 55000.0,\n'
            '      "ticker": "NIFTYBEES.NS",\n'
            '      "current_price": 280.46\n'
            '    }\n'
            '  ],\n'
            '  "rsu_strategy_summary": "Explanation of RSU taxation and sell-on-vest strategy",\n'
            '  "tax_regime_recommendation": "Explanation of New vs Old Tax Regime",\n'
            '  "actionable_steps": ["Step 1: Set aside ₹X in Liquid Fund...", "Step 2: Automate ₹Y SIP in Nifty 50 on 5th of every month...", "Step 3: ..."]\n'
            "}"
        ],
    )
    return agent

# ==========================================
# 4. HELPER FUNCTION TO RUN ADVISOR
# ==========================================
def run_financial_advisor(user_profile: UserProfileInput) -> FinancialStrategyPayload:
    """
    Executes the financial advisor agent and parses the response into Pydantic model.
    """
    # 1. Deterministic Math Profiling First
    metrics = calculate_financial_metrics(user_profile)
    
    advisor = create_financial_advisor_agent()
    
    # 2. Feed exact pre-calculated math metrics to LLM Prompt
    prompt = f"""
    Analyze this Indian software engineer's financial profile and generate a comprehensive investment strategy:

    PRE-CALCULATED FINANCIAL METRICS:
    - Monthly Take-home Salary: ₹{metrics['monthly_takehome']:,.2f}
    - Fixed Monthly Expenses: ₹{metrics['monthly_fixed_expenses']:,.2f}
    - Monthly Investable Surplus: ₹{metrics['monthly_investable_surplus']:,.2f}
    - Emergency Fund Target (6x Expenses): ₹{metrics['emergency_fund_target']:,.2f}
    - Current Liquid Savings: ₹{metrics['emergency_fund_current']:,.2f}
    - Emergency Fund Health Status: {metrics['emergency_fund_status']}

    EQUITY GRANTS & USER GOALS:
    - Annual RSUs Vesting (USD): ${user_profile.rsu_vesting_annual_usd:,.2f}
    - Risk Tolerance: {user_profile.risk_tolerance}
    - Primary Goal: {user_profile.primary_goal}
    - User Question: "{user_profile.user_query}"
    
    IMPORTANT: Make sure "monthly_takehome" and "monthly_fixed_expenses" in your output JSON match {metrics['monthly_takehome']} and {metrics['monthly_fixed_expenses']} exactly.
    Make "actionable_steps" contain specific, actionable items with exact Rupee amounts matching the surplus (₹{metrics['monthly_investable_surplus']:,.0f})!
    """
    
    response = advisor.run(prompt)
    raw_content = str(response.content).strip()
    
    # Strip markdown backticks if present
    if "```" in raw_content:
        match = re.search(r"\{.*\}", raw_content, re.DOTALL)
        if match:
            raw_content = match.group(0)

    # Parse and ensure takehome & fixed_expenses fields are set
    parsed_json = json.loads(raw_content)
    parsed_json["monthly_takehome"] = metrics["monthly_takehome"]
    parsed_json["monthly_fixed_expenses"] = metrics["monthly_fixed_expenses"]
    parsed_json["monthly_investable_surplus"] = metrics["monthly_investable_surplus"]
    parsed_json["emergency_fund_target"] = metrics["emergency_fund_target"]
    parsed_json["emergency_fund_current"] = metrics["emergency_fund_current"]
    parsed_json["emergency_fund_status"] = metrics["emergency_fund_status"]

    # Validate against Pydantic schema
    return FinancialStrategyPayload.model_validate(parsed_json)

# Test block
if __name__ == "__main__":
    print("🚀 Testing Financial Advisor Agent with Math Profiler...")
    test_user = UserProfileInput(
        monthly_takehome=180000.0,
        monthly_fixed_expenses=70000.0,
        current_liquid_savings=200000.0,
        rsu_vesting_annual_usd=10000.0,
        risk_tolerance="MODERATE",
        primary_goal="WEALTH_CREATION",
        user_query="How should I allocate my ₹1.1L monthly surplus and what do I do with my upcoming RSU vest?"
    )
    
    strategy = run_financial_advisor(test_user)
    print("\n✅ Strategy Output Generated Successfully!")
    print(f"Investable Surplus: ₹{strategy.monthly_investable_surplus:,.2f}")
    print(f"Emergency Status: {strategy.emergency_fund_status} (Target: ₹{strategy.emergency_fund_target:,.2f})")
    print(f"RSU Strategy: {strategy.rsu_strategy_summary}")
    print("\nAllocations:")
    for alloc in strategy.allocations:
        print(f"  • {alloc.category} ({alloc.percentage}%): ₹{alloc.recommended_monthly_amount:,.2f}/mo | Price: ₹{alloc.current_price}")
