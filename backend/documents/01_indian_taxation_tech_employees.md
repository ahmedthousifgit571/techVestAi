# Indian Taxation for Tech Employees

**Document ID:** 01_indian_taxation_tech_employees
**Scope:** Income tax slabs (FY 2024-25 & FY 2025-26), RSU taxation, Schedule FA foreign asset reporting, ESPP taxation
**Audience:** Salaried tech employees in India, including those at MNCs receiving foreign equity compensation (RSUs/ESPPs)
**Last updated:** August 2026
**Disclaimer:** This is general educational information, not personalized tax advice. Tax rules change frequently and individual circumstances vary — always verify current provisions with a Chartered Accountant before filing.

---

## 1. Income Tax Slabs — FY 2024-25 vs FY 2025-26

India has two parallel tax regimes. The **New Regime is the default** since FY 2023-24; taxpayers must actively opt for the Old Regime if it benefits them.

### 1.1 New Tax Regime — FY 2025-26 (AY 2026-27)

Budget 2025 substantially restructured the new regime:

| Income Slab | Rate |
|---|---|
| ₹0 – ₹4,00,000 | Nil |
| ₹4,00,000 – ₹8,00,000 | 5% |
| ₹8,00,000 – ₹12,00,000 | 10% |
| ₹12,00,000 – ₹16,00,000 | 15% |
| ₹16,00,000 – ₹20,00,000 | 20% |
| ₹20,00,000 – ₹24,00,000 | 25% |
| Above ₹24,00,000 | 30% |

Key points:
- **Section 87A rebate**: raised to ₹60,000, effectively making income up to **₹12,00,000** tax-free.
- **Standard deduction**: ₹75,000 for salaried employees/pensioners — so salaried individuals pay **zero tax up to ₹12,75,000** in gross salary.
- These slabs were retained unchanged for FY 2026-27 by Budget 2026 (no further revision).
- The rebate does **not** apply to capital gains or other special-rate income, and is unavailable to NRIs.

### 1.2 New Tax Regime — FY 2024-25 (AY 2025-26)

The regime in force before the Budget 2025 revision:

| Income Slab | Rate |
|---|---|
| ₹0 – ₹3,00,000 | Nil |
| ₹3,00,000 – ₹7,00,000 | 5% |
| ₹7,00,000 – ₹10,00,000 | 10% |
| ₹10,00,000 – ₹12,00,000 | 15% |
| ₹12,00,000 – ₹15,00,000 | 20% |
| Above ₹15,00,000 | 30% |

- Section 87A rebate: up to ₹25,000, making income up to **₹7,00,000** tax-free.
- Standard deduction: ₹75,000 (raised from ₹50,000 by Budget 2024).

### 1.3 Old Tax Regime (unchanged across both years)

For individuals below 60 years:

| Income Slab | Rate |
|---|---|
| ₹0 – ₹2,50,000 | Nil |
| ₹2,50,000 – ₹5,00,000 | 5% |
| ₹5,00,000 – ₹10,00,000 | 20% |
| Above ₹10,00,000 | 30% |

- Section 87A rebate: up to ₹12,500, making income up to **₹5,00,000** tax-free.
- Relaxed slabs for senior citizens (60–80 yrs, exemption ₹3L) and super senior citizens (80+, exemption ₹5L).
- Allows deductions: Section 80C (₹1.5L — PF, ELSS, life insurance, etc.), 80D (health insurance), HRA, home loan interest, LTA, and more.
- To opt for the old regime: salaried employees declare it to their employer before the investment-declaration deadline; those with business/professional income must file **Form 10-IEA** and can switch back to the old regime only once in a lifetime.

### 1.4 Surcharge & Cess (applies on top of slab tax in both regimes)

| Income | Surcharge |
|---|---|
| ₹50L – ₹1Cr | 10% |
| ₹1Cr – ₹2Cr | 15% |
| ₹2Cr – ₹5Cr | 25% |
| Above ₹5Cr | 37% (old regime only) |

- **New regime caps maximum surcharge at 25%** (vs. 37% under the old regime for income above ₹5Cr) — relevant for high-earning tech employees with large equity payouts.
- A flat **4% Health & Education Cess** applies on (tax + surcharge) under both regimes.

### 1.5 Old vs. New — Which to Choose

Rule of thumb for tech employees: the new regime tends to win unless total deductions (80C + HRA + home loan interest + 80D, etc.) exceed roughly **₹5–7 lakh** annually. For someone with substantial home loan interest or maximized 80C + HRA claims, the old regime can still be cheaper despite higher headline rates. Since RSU/ESPP perquisite income is added to salary and taxed at slab rates regardless of regime, employees with large equity compensation should model both regimes each year rather than assume the default is optimal.

> **Note:** The **Income-tax Act, 2025** replaced the Income-tax Act, 1961 from Tax Year 2026-27 onward, renumbering many provisions (e.g., the perquisite clause moved from Section 17(2)(vi) to Section 17(1)(d); TDS on salary moved from Section 192 to Section 392). The underlying mechanics are unchanged — only section numbers differ — but grant letters, Form 16, and older reference material may still cite the old section numbers.

---

## 2. RSU Taxation

Restricted Stock Units (RSUs) trigger **two separate taxable events** in India — unlike a simple capital asset, they are taxed once as salary and again as capital gains.

### 2.1 Stage 1 — Vesting (Perquisite Tax)

- On the vesting date, the **Fair Market Value (FMV)** of the shares received is treated as a **perquisite** under Section 17(2)(vi)/17(1)(d) and added to **salary income**.
- No tax event happens at grant — only at vesting.
- For foreign-company shares, FMV is converted to INR using the **SBI TT Buying Rate (TTBR)** on the vesting date, per Rule 26 of the Income-tax Rules.
- Formula: `Perquisite Value = Number of shares vested × (FMV per share on vesting date − price paid, usually ₹0 for RSUs)`
- This perquisite is taxed at the employee's **slab rate** — for most tech employees in the 30% bracket, effective TDS is **~31.2%** (30% + 4% cess), higher if surcharge applies.
- The employer (Indian entity) withholds TDS under Section 192/392, and it appears in **Form 16 Part B** under "Value of perquisites u/s 17(2)" and in **Form 26AS**.
- If the employer is a foreign company with no Indian payroll, the employee must self-compute the perquisite and pay **advance tax**.

### 2.2 Stage 2 — Sale (Capital Gains Tax)

- Once vested, the shares are a capital asset. The **cost of acquisition = FMV on the vesting date** (i.e., only appreciation *after* vesting is a capital gain).
- The **holding period starts from the vesting date**, not the grant date.
- Foreign company shares are treated as **unlisted securities** for Indian tax purposes (even if listed on NASDAQ/NYSE), so:
  - **Long-Term (LTCG)**: held > 24 months → taxed at a flat **12.5%**, no indexation (Section 112).
  - **Short-Term (STCG)**: held ≤ 24 months → taxed at the employee's **slab rate** (added to total income; not the flat 20% rate, which applies only to India-listed, STT-paid shares).
- Formula: `Capital Gain = Sale Price − FMV on Vesting Date`

### 2.3 Worked Example

An employee vests 200 RSUs when the stock is at $150/share, with SBI TTBR at ₹84/USD:
- Perquisite value = 200 × $150 × ₹84 = **₹25,20,000**, added to salary, taxed at slab rate (~31.2% TDS ≈ ₹7,86,240 withheld).
- Cost basis for capital gains = ₹25,20,000 (i.e., ₹12,600/share).
- If sold 14 months later at $180/share (₹87/USD): sale value = 200 × $180 × ₹87 = ₹31,32,000. Gain = ₹6,12,000, taxed as **STCG at slab rate** (held < 24 months).
- Had the employee waited past the 24-month mark, the same gain would qualify for **LTCG at 12.5%** instead — a meaningful tax saving on large gains.

### 2.4 Cross-Border Nuance

If RSUs vest partly while the employee was based outside India (e.g., relocated mid-vesting-period), the perquisite may be apportioned on a pro-rata basis using days of stay during the vesting period, potentially creating double-taxation exposure that a DTAA (Double Taxation Avoidance Agreement) and Foreign Tax Credit (Form 67) may need to resolve.

---

## 3. Schedule FA — Foreign Asset Reporting

Any tech employee holding foreign-company RSUs, ESPP shares, or direct foreign stock investments (e.g., via LRS) is required to disclose these as **foreign assets**, separate from reporting the income itself.

### 3.1 Who Must File It

- Applies to **Resident and Ordinarily Resident (ROR)** individuals (not RNOR or non-residents).
- Mandatory if you held **any** foreign asset at **any point** during the relevant calendar year — vested RSUs, ESPP shares, direct US/foreign stocks, foreign brokerage or bank accounts, foreign mutual funds, foreign real estate, or crypto held on foreign exchanges.
- **There is generally no minimum value threshold** for the disclosure obligation itself — even a single share of a foreign company must be reported.

### 3.2 Which ITR Form

- Only **ITR-2** (no business/professional income) or **ITR-3** (with business/professional income) support Schedule FA.
- **ITR-1 and ITR-4 cannot be used** if you hold foreign assets — filing them omits the mandatory disclosure entirely.

### 3.3 The Calendar-Year Trap

This is the detail employees most often miss: **Schedule FA follows the foreign jurisdiction's calendar year (1 January – 31 December)**, not the Indian financial year (1 April – 31 March).

Example: RSUs vested in October 2025 must be disclosed in Schedule FA for **calendar year 2025**, which is reported in the **ITR filed for FY 2025-26** (i.e., the return filed by July/August 2026).

### 3.4 What Gets Reported

- Foreign equity holdings go in **Table A3** of Schedule FA (details: country, foreign entity name, acquisition date, initial investment, peak value during the year, closing value, sale proceeds if sold).
- Related schedules often needed alongside it:
  - **Schedule FSI** — foreign-source income (dividends, capital gains) earned during the year.
  - **Schedule TR** — claiming Foreign Tax Credit (FTC) for tax already withheld abroad (e.g., US withholding tax on dividends); requires filing **Form 67 before the ITR**.

### 3.5 Penalties (Black Money Act, 2015)

- A flat **₹10 lakh penalty per assessment year** under Section 43 of the Black Money Act for failing to report a foreign asset — this can apply **even if no tax was actually evaded** or the account/holding value was small.
- Willful evasion can additionally trigger **tax at 30% plus a penalty of three times that tax** (~120% of asset value) and **prosecution risk of 3–10 years' imprisonment**.
- Sources differ on whether a safe-harbor threshold (commonly cited figures range ₹5 lakh–₹20 lakh) removes the *penalty* for small foreign **bank account** balances specifically — this relief, where it exists, is narrow and does not remove the disclosure requirement for stocks, RSUs, or ESPP shares. Given the inconsistency across sources and the severity of the penalty, treat "report everything, regardless of value" as the safe default.

### 3.6 Deadlines

Aligned with the ITR filing deadline for the relevant category:
- **31 July** — individuals not subject to audit (ITR-2, most salaried employees with capital gains/RSUs).
- **31 August / later** — those with ITR-3 in audit cases (deadlines are sometimes extended; verify each year).

---

## 4. ESPP Taxation

Employee Stock Purchase Plans (ESPPs) let employees buy company stock at a discount (typically up to 15%) via payroll deductions, often over a 6-month offering window.

### 4.1 How the Discount Works

- Employees contribute 1–15% of salary each pay cycle; accumulated funds purchase shares at the end of the offering period.
- Many plans include a **lookback provision**: the discount is applied to the *lower* of the stock price at the start or end of the offering period, which can make the effective discount larger than 15% if the stock rose during the window.
- Example: stock is ₹100 at the start, ₹120 at purchase. With lookback, the 15% discount applies to ₹100 → purchase price = **₹85**, even though the market price at purchase is ₹120.

### 4.2 Stage 1 — Purchase (Perquisite Tax)

- The **discount itself is taxable as a perquisite** (salary income) under Section 17(2), in the financial year of purchase — not deferred until sale.
- Formula: `Perquisite = (FMV on purchase date − price actually paid) × number of shares`
- Using the example above: perquisite = (₹120 − ₹85) = ₹35/share, added to salary and taxed at slab rate.
- Note: the money originally contributed from salary was **already taxed** when earned — only the *discount* is taxed again here, not the full contribution.
- TDS is deducted by the employer under Section 192/392, commonly via a **"sell-to-cover"** mechanism — a portion of the purchased shares is immediately sold to fund the TDS liability — or added to regular payroll TDS.

### 4.3 Stage 2 — Sale (Capital Gains Tax)

- Cost basis for capital gains = **FMV on the purchase date** (₹120 in the example above), not the discounted price paid.
- Same rules as RSUs apply: foreign-company shares are treated as unlisted, so **LTCG (>24 months) = 12.5% flat**, **STCG (≤24 months) = slab rate**.

### 4.4 Remittance & TCS

- ESPP contributions to a foreign parent company's plan count as **outward remittance** under RBI's Liberalised Remittance Scheme (LRS), even though the employer typically handles the transfer.
- **Tax Collected at Source (TCS) of 20%** applies to outward remittances for investment purposes once cumulative LRS remittances in a financial year exceed **₹7 lakh**.
- This TCS is **not an additional cost** — it is reflected in Form 26AS and can be fully claimed as credit against the final tax liability when filing the ITR.

---

## 5. Quick Reference — Key Numbers Cheat Sheet

| Item | Value |
|---|---|
| New regime tax-free threshold (FY 25-26, with 87A) | ₹12,00,000 |
| New regime tax-free salary (with std. deduction) | ₹12,75,000 |
| Old regime tax-free threshold (with 87A) | ₹5,00,000 |
| Standard deduction (salaried, both years) | ₹75,000 |
| LTCG rate — listed Indian equity (STT paid) | 12.5% (₹1.25L exemption/yr) |
| STCG rate — listed Indian equity (STT paid) | 20% |
| LTCG rate — foreign/unlisted shares (RSU/ESPP) | 12.5% flat, no indexation |
| STCG rate — foreign/unlisted shares (RSU/ESPP) | Slab rate |
| LTCG holding period — foreign/unlisted shares | > 24 months |
| Typical RSU/ESPP perquisite TDS (30% slab) | ~31.2% (30% + 4% cess) |
| Schedule FA — ITR forms allowed | ITR-2 or ITR-3 only |
| Schedule FA — reporting period | Calendar year (Jan–Dec) |
| Schedule FA — non-disclosure penalty | ₹10,00,000 per assessment year |
| LRS TCS threshold (remittances for investment) | 20% TCS above ₹7,00,000/year (reclaimable) |

---

## Sources

- ClearTax — Income Tax Slab Rates
- Axis Max Life Insurance — Income Tax Slab Rates FY 2025-26/AY 2026-27
- Bajaj Finserv — Income Tax Slabs FY 2025-26
- QuikChex — Income Tax Slabs FY 2024-25
- FileWise — RSU Taxation in India (FY 2025-26)
- EquityList — RSU Taxation in India: Complete Guide; ESOP vs ESPP
- V Ramaratnam & Co. — RSU Taxation in India
- Toolisky — RSU Tax Calculator India (Income-tax Act 2025 update)
- Reyman Wealth — Taxing Foreign Equity in India: RSUs, ESPPs & Overseas Stocks
- IndiaFilings — Schedule FA Disclosure in ITR-2
- Winvesta — How to File US Stock Income in Indian ITR
- Vested — Schedule FA AY 2026-27 Complete Guide
- BestTaxInfo — Foreign Assets Disclosure in ITR 2026
- Tax2win — Schedule FA in ITR; ESPP Tax Implications
- BankBazaar — RSU, ESOPs & ESPP Taxation
- Paasa — ESPP Tax in India
- Tax Garden — ESPP Taxation India AY 2026-27

*Retrieved via web search, August 2026. Given the pace of Indian tax legislation (Income-tax Act 2025 rollout, annual Budget revisions), verify current figures before relying on this document for filing decisions.*
