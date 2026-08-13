export interface UserProfileInput {
  monthly_takehome: number;
  monthly_fixed_expenses: number;
  current_liquid_savings: number;
  rsu_vesting_annual_usd: number;
  risk_tolerance: 'LOW' | 'MODERATE' | 'HIGH';
  primary_goal: 'WEALTH_CREATION' | 'FIRE' | 'BUY_HOUSE_3YRS' | 'EMERGENCY_FUND';
  user_query: string;
}

export interface AssetAllocation {
  category: string;
  percentage: number;
  recommended_monthly_amount: number;
  ticker?: string;
  current_price?: number;
}

export interface FinancialStrategyPayload {
  monthly_takehome?: number;
  monthly_fixed_expenses?: number;
  monthly_investable_surplus: number;
  emergency_fund_target: number;
  emergency_fund_current: number;
  emergency_fund_status: 'HEALTHY' | 'BUILDING' | 'CRITICAL';
  horizon_recommendation: 'LONG_TERM' | 'SHORT_TERM' | 'HYBRID';
  recommended_min_starting_sip: number;
  allocations: AssetAllocation[];
  rsu_strategy_summary: string;
  tax_regime_recommendation: string;
  actionable_steps: string[];
}

export interface AgentExecutionStep {
  agent_name: string;
  step_type: 'THINKING' | 'TOOL_CALL' | 'COMPLETED' | 'ERROR';
  message: string;
  payload?: FinancialStrategyPayload;
  timestamp?: string;
}

export interface PresetPersona {
  name: string;
  role: string;
  company: string;
  badge: string;
  input: UserProfileInput;
}
