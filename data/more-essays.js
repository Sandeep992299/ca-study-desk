// Additional Quality Scenario-Based Corporate Level Essays (5 CFR + 5 AMAF)
W.push(
['F','SLFRS 15 Revenue',10,
`<p><strong>Lanka Bridge Builders PLC (LBB)</strong> signed a fixed-price contract on <strong>1 April 2025</strong> to construct a commercial warehouse on the customer's land for <strong>Rs. 200 million</strong>. Performance obligation is satisfied <strong>over time</strong> (measured using input costs incurred). Data as at 31 March 2026: Costs incurred to date = <strong>Rs. 90 million</strong>; Estimated remaining costs to complete = <strong>Rs. 60 million</strong>; Progress billings issued = <strong>Rs. 105 million</strong>; Cash received = <strong>Rs. 85 million</strong>.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q16',
  title:'Lanka Bridge Builders — SLFRS 15 Over-Time Contract & Contract Balances',
  theoryKey:'SLFRS 15 Revenue',
  parts:[
    { id:'(a)', marks:6, prompt:'<strong>Calculate</strong> the stage of completion, revenue, cost of sales, profit, and SOFP contract asset/liability/receivable as at 31 March 2026.',
      answer:`• Total estimated contract cost = 90 + 60 = **Rs. 150m** (expected profit = 200 − 150 = Rs. 50m, profitable).
• Stage of completion (cost-to-cost) = 90 / 150 = **60.0%**
• Profit or Loss (FY 2025/26):
  - Revenue = 60% × 200m = **Rs. 120.0m**
  - Cost of sales = **Rs. 90.0m**
  - Gross profit = **Rs. 30.0m**
• SOFP at 31 March 2026:
  - Trade Receivable (billed − cash received) = 105 − 85 = **Rs. 20.0m**
  - **Contract Asset** (Revenue recognised 120m − Progress billings 105m) = **Rs. 15.0m**.`,
      why:`• Why Rs. 15m is a Contract Asset (not a Trade Receivable): LBB has earned the right to Rs. 120m by performing work, but has only an unconditional right to bill Rs. 105m so far—the remaining Rs. 15m is conditional on future milestones.` },
    { id:'(b)', marks:4, prompt:'<strong>Explain</strong> how the accounting would change if estimated remaining costs jumped to Rs. 130m (making total cost Rs. 220m).',
      answer:`Total cost (90 + 130 = Rs. 220m) now exceeds contract price (Rs. 200m), creating an **onerous contract** under LKAS 37! Recognise the **entire expected loss of Rs. 20m** immediately: revenue = 90/220 × 200 = Rs. 81.8m, cost of sales = Rs. 90m (loss Rs. 8.2m), plus an **onerous contract provision of Rs. 11.8m** for the remaining future loss.`,
      why:`• Never spread an expected contract loss over future years—recognise 100% of the foreseeable loss immediately.` }
  ]
}],

['F','LKAS 20 Government grants',10,
`<p>On <strong>1 April 2025</strong>, <strong>GreenEnergy (Pvt) Ltd</strong> received a government grant of <strong>Rs. 30 million</strong> towards the purchase of solar manufacturing equipment costing <strong>Rs. 120 million</strong> (useful life <strong>6 years</strong>, straight-line, nil residual value). The grant is conditional on maintaining at least 50 local jobs for 3 years. Separately, GreenEnergy received <strong>Rs. 8 million</strong> on 1 October 2025 as immediate compensation for flood losses incurred in August 2025.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q17',
  title:'GreenEnergy (Pvt) Ltd — LKAS 20 Capital & Income Grants',
  theoryKey:'LKAS 20 Government grants',
  parts:[
    { id:'(a)', marks:6, prompt:'<strong>Show</strong> the two permitted accounting treatments for the Rs. 30m capital grant and the treatment of the Rs. 8m flood grant for FY 2025/26.',
      answer:`1. Capital Grant (Rs. 30m) — Two LKAS 20 Options:
• **Option 1 (Deferred Income):**
  - Equipment capitalised at **Rs. 120m**; Depreciation = 120 / 6 = **Rs. 20.0m** expense; Closing PPE = **Rs. 100.0m**.
  - Deferred income = Rs. 30m; Grant income released = 30 / 6 = **Rs. 5.0m** credit in P&L; Closing Deferred Income = **Rs. 25.0m** (5m current, 20m non-current).
  - Net P&L impact = −20 + 5 = **−Rs. 15.0m**.
• **Option 2 (Deduct from Asset Cost):**
  - Net Equipment cost = 120 − 30 = **Rs. 90m**; Depreciation = 90 / 6 = **Rs. 15.0m** expense; Closing PPE = **Rs. 75.0m**.
  - Net P&L impact = **−Rs. 15.0m** (identical!).

2. Flood Compensation Grant (Rs. 8m): Recognise **Rs. 8m immediately in P&L** (compensation for losses already incurred, no future conditions).`,
      why:`• Key rule: Grants are recognised in P&L on a systematic basis matching the related costs—never credit a capital grant directly to equity or 100% to P&L on receipt!` },
    { id:'(b)', marks:4, prompt:'<strong>Explain</strong> the accounting if GreenEnergy breaches the job condition in Year 2 and must repay Rs. 30m.',
      answer:`A government grant that becomes repayable is accounted for as a **change in accounting estimate (LKAS 8 — prospective)**:
• Under Option 1 (Deferred Income): Debit the unamortised Deferred Income balance (Rs. 25m) first, and recognise any excess repayment (Rs. 5m) immediately in **P&L**.
• Under Option 2 (Asset Deduction): Increase the asset carrying amount by Rs. 30m and recognise the cumulative extra depreciation that would have been charged to date (Rs. 5m) immediately in **P&L**.`,
      why:`• Remember: Grant repayment is NEVER a prior-period error—it is prospective.` }
  ]
}],

['F','LKAS 24 Related parties',10,
`<p><strong>Ceylon Diversified PLC</strong> had the following transactions during FY 2025/26: (1) Sold goods for Rs. 25m (at normal market price) to <strong>TechLink (Pvt) Ltd</strong>, a company wholly owned by the spouse of Ceylon's CEO; (2) Paid Rs. 18m salary and Rs. 4m post-employment pension contributions to its Key Management Personnel (KMP); (3) Provided an interest-free Rs. 50m guarantee for a 100%-owned subsidiary's bank loan (nil fee charged).</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q18',
  title:'Ceylon Diversified PLC — LKAS 24 Related Party Disclosures',
  theoryKey:'LKAS 24 Related parties',
  parts:[
    { id:'(a)', marks:7, prompt:'<strong>Determine</strong> whether each party/transaction is a related party under LKAS 24 and specify the required disclosures.',
      answer:`1. **TechLink (Pvt) Ltd (CEO's spouse's company):** **Related party** (entity controlled by close family member of KMP). Even though the Rs. 25m sale was at arm's length, LKAS 24 requires disclosing: nature of relationship, Rs. 25m transaction amount, outstanding balances, and provisions/bad debts (never claim "arm's length" unless substantiated).
2. **Key Management Personnel (KMP):** **Related parties**. Disclose total KMP compensation **in aggregate** (Rs. 22m), broken down by category: short-term employee benefits (Rs. 18m) and post-employment benefits (Rs. 4m).
3. **100% Subsidiary Guarantee (Rs. 50m):** **Related party** in Ceylon's **separate** financial statements (disclose the Rs. 50m guarantee even though nil fee was charged!). Eliminated on consolidation.`,
      why:`• Common trap: Thinking "arm's-length market price" or "zero fee" exempts a transaction from LKAS 24 disclosure—ALL material related party transactions must be disclosed!` },
    { id:'(b)', marks:3, prompt:'<strong>Explain</strong> why parent-subsidiary control relationships must be disclosed even when no transactions occurred.',
      answer:`Users need to know who controls the entity because the mere existence of control can influence the entity's operating policies, credit standing, and future transactions—even if none occurred during the current year.`,
      why:`• Exam tip: Always disclose the name of the parent and ultimate controlling party.` }
  ]
}],

['F','LKAS 8 Policies and estimates',10,
`<p>During FY 2025/26, <strong>Lanka Ceramics PLC</strong> made three adjustments: (1) Changed depreciation of kilns from 15% reducing balance to 10 years straight-line due to new engineering wear data (opening CA = Rs. 100m, remaining life 8 years); (2) Switched inventory valuation from FIFO to Weighted Average Cost to better match industry peers (prior-year closing inventory would have been Rs. 12m lower); (3) Discovered that Rs. 18m of 2024/25 sales were actually fake invoices recorded in error.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q19',
  title:'Lanka Ceramics PLC — LKAS 8 Policies, Estimates & Prior-Period Errors',
  theoryKey:'LKAS 8 Policies and estimates',
  parts:[
    { id:'(a)', marks:7, prompt:'<strong>Classify</strong> each item under LKAS 8 and explain the required accounting treatment (ignore tax).',
      answer:`1. **Kiln depreciation change:** **Change in accounting estimate** (depreciation method reflects pattern of consumption of future benefits). Apply **prospectively** from 1 April 2025: FY 25/26 depreciation = 100m / 8 yrs = **Rs. 12.5m**. Do NOT restate prior years.
2. **FIFO to Weighted Average:** **Voluntary change in accounting policy** (only permitted if it provides reliable and more relevant information). Apply **retrospectively**: reduce opening retained earnings (1 Apr 2025) by **Rs. 12m** and restate 2024/25 comparative figures.
3. **Fake 2024/25 invoices (Rs. 18m):** **Prior-period material error** (fraud/error). Correct **retrospectively** by restating 2024/25 comparatives (reduce 24/25 revenue & receivables by Rs. 18m) and reducing opening retained earnings by Rs. 18m.`,
      why:`• Golden LKAS 8 rule: Policies & Errors = **Retrospective** (adjust opening retained earnings & comparatives); Estimates = **Prospective** (current & future years only).` },
    { id:'(b)', marks:3, prompt:'<strong>State</strong> when a third Statement of Financial Position (at the beginning of the preceding period) is required.',
      answer:`Under LKAS 1 / LKAS 8, an entity must present a third SOFP as at the **beginning of the preceding period** (1 April 2024) when a retrospective policy change or prior-period error restatement has a **material effect** on the information in the SOFP at that date.`,
      why:`• Exam tip: Useful 3-mark detail for Corporate Level FR.` }
  ]
}],

['F','Group accounts',25,
`<p><strong>Colombo Retail PLC (CR)</strong> acquired <strong>80%</strong> of <strong>Island Foods Ltd (IF)</strong> on <strong>1 October 2025</strong> (year-end 31 March 2026) and also holds <strong>25%</strong> of <strong>FreshFarm Ltd (FF)</strong> (an associate). Draft Statements of Profit or Loss for the year ended 31 March 2026 (Rs. million):</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>For year ended 31 March 2026</th><th class="num">Colombo Retail</th><th class="num">Island Foods (full yr)</th></tr>
<tr><td>Revenue</td><td class="num">2,000</td><td class="num">1,200</td></tr>
<tr><td>Cost of sales</td><td class="num">(1,200)</td><td class="num">(720)</td></tr>
<tr><td>Gross profit</td><td class="num">800</td><td class="num">480</td></tr>
<tr><td>Operating expenses</td><td class="num">(300)</td><td class="num">(180)</td></tr>
<tr><td>Profit before tax</td><td class="num">500</td><td class="num">300</td></tr>
<tr><td>Income tax expense</td><td class="num">(150)</td><td class="num">(90)</td></tr>
<tr><th>Profit for the year</th><th class="num">350</th><th class="num">210</th></tr>
</table></div>
<p><strong>Additional info:</strong> (1) IF's profits accrued evenly over the year. (2) At 1 Oct 2025, IF's plant had a fair value Rs. 40m above carrying amount (remaining life 5 years; charge extra depreciation to Cost of sales). (3) From Nov 2025 to Feb 2026, CR sold goods to IF for <strong>Rs. 60m</strong> (25% mark-up on cost); 50% remained in IF's closing inventory. (4) FF (associate) earned profit after tax of <strong>Rs. 80m</strong> for the full year. (5) Goodwill impairment on IF for the year = <strong>Rs. 10m</strong> (charge to Operating expenses; NCI measured at fair value).</p>`,
`See full Consolidated P&L and workings.`,
{
  paper:'Practice Bank', section:'Section B', qno:'CFR Q20',
  title:'Colombo Retail PLC — Consolidated Statement of Profit or Loss (Mid-Year Acquisition)',
  theoryKey:'Group accounts',
  parts:[
    { id:'(a)', marks:20, prompt:'<strong>Prepare</strong> the Consolidated Statement of Profit or Loss of Colombo Retail Group for the year ended 31 March 2026, showing profit attributable to Owners of Parent and NCI.',
      answer:`COLOMBO RETAIL GROUP — CONSOLIDATED P&L FOR YEAR ENDED 31 MARCH 2026 (Rs. million)

(Time-apportion Island Foods 6/12 from 1 Oct 2025 – 31 Mar 2026!)

• Revenue: 2,000 + (6/12 × 1,200) − 60 (intra-group sales) = **Rs. 2,540.0m**
• Cost of sales: 1,200 + (6/12 × 720) − 60 (intra-group) + 6.0 (PURP) + 4.0 (FV dep) = **Rs. 1,510.0m**
  - PURP: 60 × 50% unsold × (25/125) = **Rs. 6.0m** (added to CoS, seller = CR)
  - Extra plant dep: (40m / 5 yrs) × 6/12 = **Rs. 4.0m** (added to CoS)
• **Gross Profit** = 2,540.0 − 1,510.0 = **Rs. 1,030.0m**
• Operating expenses: 300 + (6/12 × 180) + 10.0 (GW impairment) = **Rs. 400.0m**
• Share of profit of Associate (FF): 25% × 80 = **+Rs. 20.0m**
• **Profit Before Tax** = 1,030 − 400 + 20 = **Rs. 650.0m**
• Income tax expense: 150 + (6/12 × 90) = **(Rs. 195.0m)**
• **Profit for the Year = Rs. 455.0 million**

Attributable to:
• **Non-Controlling Interest (20% of IF's adjusted 6m profit):**
  IF 6m profit = 105.0 − 4.0 (FV dep) − 10.0 (GW imp, since NCI is at FV!) = **91.0m**
  (Note: PURP of 6.0m was on *CR's* sale, so it does NOT reduce IF's profit!)
  NCI share = 20% × 91.0 = **Rs. 18.2m**
• **Owners of the Parent** = 455.0 − 18.2 = **Rs. 436.8 million**
  (Check: CR own 350 − 6 PURP + 80%×91 [72.8] + 20 Assoc = **436.8m**!).`,
      why:`• Three classic Consolidated P&L traps avoided: (1) Only consolidate 6/12 of IF; (2) Deduct 100% of intra-group sales (60m) from BOTH Revenue and CoS; (3) Goodwill impairment reduces NCI ONLY when NCI is measured at fair value.` },
    { id:'(b)', marks:5, prompt:'<strong>Explain</strong> why the Rs. 6m PURP adjustment did not affect the NCI calculation above.',
      answer:`Because **Colombo Retail (the parent)** was the seller ("downstream" sale), the unrealised profit sits entirely in the parent's books. Therefore, 100% of the Rs. 6m PURP is borne by the owners of the parent, and NCI's 20% share of Island Foods' profit is unaffected.`,
      why:`• Rule: Downstream sale (Parent → Sub) = 100% parent bears PURP; Upstream sale (Sub → Parent) = Parent and NCI share PURP.` }
  ]
}],

['M','Investment and valuation',25,
`<p><strong>Lanka Logistics PLC</strong> needs new sorting machinery costing <strong>Rs. 100 million</strong> (4-year life, residual value <strong>Rs. 12 million</strong> at Year 4). Two financing options:</p>
<ul>
<li><strong>Option 1 (Buy):</strong> Borrow at <strong>14% p.a. pre-tax</strong>. Tax depreciation = <strong>25% straight-line</strong> on cost (TWDV = 0 at Year 4; residual proceeds are taxable). Corporate tax = <strong>30%</strong> (paid same year). Maintenance costs = <strong>Rs. 5 million/year</strong> (tax-deductible).</li>
<li><strong>Option 2 (Lease):</strong> 4-year finance lease with annual rentals of <strong>Rs. 29 million</strong> payable in advance (Year 0, 1, 2, 3), inclusive of maintenance. Lease rentals are fully tax-deductible when paid.</li>
</ul>`,
`See structured parts (a)-(c).`,
{
  paper:'Practice Bank', section:'Section B', qno:'AMAF Q16',
  title:'Lanka Logistics PLC — Lease vs Buy Financing Decision',
  theoryKey:'Investment and valuation',
  parts:[
    { id:'(a)', marks:15, prompt:'<strong>Calculate</strong> the PV of the net cost of Buying vs Leasing using the after-tax cost of borrowing, and recommend the cheaper financing option.',
      answer:`1. Discount rate = After-tax cost of borrowing = 14% × (1 − 30%) = **9.8% ≈ 10%** (use 10% for clean factors: Y1=0.909, Y2=0.826, Y3=0.751, Y4=0.683; 4-yr AF=3.170).

2. **Cost of BUYING (PV of net outflows, Rs. m):**
• Initial outlay (Y0): −100.00 × 1.000 = −100.00
• After-tax maintenance (Y1–Y4): −5 × 0.70 = −3.50/yr × 3.170 = −11.10
• Tax dep shield (25m × 30% = +7.50/yr, Y1–Y4): +7.50 × 3.170 = +23.78
• Y4 Residual value (+12.00) less balancing charge tax (−12 × 30% = −3.60) = +8.40 × 0.683 = +5.74
→ **PV Cost of Buying** = −100.00 − 11.10 + 23.78 + 5.74 = **−Rs. 81.58 million**.

3. **Cost of LEASING (PV of net outflows, Rs. m):**
• Lease rentals (Y0–Y3): −29.00/yr × (1 + 2.487 [3-yr AF at 10%]) = −29.00 × 3.487 = −101.12
• Tax relief on rentals (29 × 30% = +8.70/yr, Y0–Y3 if same-year tax): +8.70 × 3.487 = +30.34
→ **PV Cost of Leasing** = −101.12 + 30.34 = **−Rs. 70.78 million**.

Recommendation: **LEASE** the machinery — it is cheaper in PV terms by **Rs. 10.80 million** (81.58 − 70.78).`,
      why:`• Why we discount at the *after-tax cost of borrowing* (not WACC!): Lease vs Buy is a **financing** decision (the investment decision to use the machine is already made), so we compare leasing against its direct substitute—a secured bank loan.` },
    { id:'(b)', marks:5, prompt:'<strong>Explain</strong> why the investment decision and the financing decision are separated in Lease vs Buy appraisal.',
      answer:`First, appraise whether the project has a positive NPV at WACC (investment decision). Only if viable, compare financing alternatives (leasing vs borrowing) at the after-tax cost of debt—mixing financing flows into the WACC appraisal would double-count tax shields.`,
      why:`• Exam tip: Never discount Lease vs Buy cash flows at WACC!` },
    { id:'(c)', marks:5, prompt:'<strong>Discuss</strong> three (03) non-financial factors in choosing between leasing and buying.',
      answer:`1. **Obsolescence & flexibility:** Leasing transfers technology obsolescence risk to the lessor if upgrades are frequent.
2. **Balance sheet & covenants:** Under SLFRS 16, most leases still appear as ROU assets and lease liabilities, affecting gearing covenants.
3. **Maintenance quality & residual upside:** Buying lets Lanka Logistics control maintenance standards and keep any upside if the machine lasts beyond 4 years.`,
      why:`• Mentioning SLFRS 16 on-balance-sheet recognition shows strong cross-paper awareness.` }
  ]
}],

['M','Strategic management accounting',10,
`<p><strong>Ceylon Precision Ltd</strong> currently absorbs production overheads using direct labour hours (total overheads = <strong>Rs. 18,000,000</strong>; total labour hours = <strong>90,000</strong> → OAR = <strong>Rs. 200/hr</strong>). Product A (high-volume: 10,000 units, 4 hrs/unit, 10 batches, 20 inspections) and Product B (low-volume custom: 2,000 units, 25 hrs/unit, 40 batches, 80 inspections). Overhead breakdown: Machine setups = <strong>Rs. 6,000,000</strong> (50 batches); Quality inspections = <strong>Rs. 12,000,000</strong> (100 inspections).</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q17',
  title:'Ceylon Precision Ltd — Activity-Based Costing (ABC) vs Traditional',
  theoryKey:'Strategic management accounting',
  parts:[
    { id:'(a)', marks:7, prompt:'<strong>Calculate</strong> the overhead cost per unit for Product A and Product B under: (i) Traditional absorption costing, and (ii) Activity-Based Costing (ABC).',
      answer:`(i) Traditional Costing (OAR = Rs. 200/labour hr):
• Product A: 4 hrs × 200 = **Rs. 800/unit**
• Product B: 25 hrs × 200 = **Rs. 5,000/unit**

(ii) Activity-Based Costing (ABC):
• Setup driver rate = 6,000,000 / 50 batches = **Rs. 120,000 / batch**
• Inspection driver rate = 12,000,000 / 100 inspections = **Rs. 120,000 / inspection**
• **Product A:** (10 × 120k) + (20 × 120k) = 1.2m + 2.4m = Rs. 3.6m / 10,000 units = **Rs. 360/unit** (Traditional over-costed A by Rs. 440/unit!)
• **Product B:** (40 × 120k) + (80 × 120k) = 4.8m + 9.6m = Rs. 14.4m / 2,000 units = **Rs. 7,200/unit** (Traditional under-costed B by Rs. 2,200/unit!).`,
      why:`• Classic ABC insight: Traditional volume-based costing over-costs high-volume simple products (A) and severely under-costs low-volume complex products (B) that drive setups and inspections.` },
    { id:'(b)', marks:3, prompt:'<strong>Explain</strong> how ABC changes Ceylon Precision\'s pricing and product-mix strategy.',
      answer:`Under traditional costing, Ceylon Precision may have overpriced Product A (losing market share to competitors) while underpricing complex Product B (selling it at a hidden loss!). ABC enables accurate cost-plus pricing and targeted reduction of small-batch setup/inspection activities.`,
      why:`• Always link ABC numbers back to pricing distortion and batch-size decisions.` }
  ]
}],

['M','Extra: Business valuation and financing',10,
`<p><strong>Island Beverages PLC</strong> is valued using Free Cash Flow to Firm (FCFF). Forecast FCFF: Year 1 = <strong>Rs. 50m</strong>, Year 2 = <strong>Rs. 60m</strong>, Year 3 = <strong>Rs. 70m</strong>, followed by <strong>4% p.a. perpetual growth</strong> from Year 4 onwards. WACC = <strong>12%</strong> (discount factors: Y1=0.8929, Y2=0.7972, Y3=0.7118). Island Beverages also has <strong>Rs. 180 million</strong> of debt and <strong>Rs. 20 million</strong> of cash.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q18',
  title:'Island Beverages PLC — Free Cash Flow (DCF) Business Valuation',
  theoryKey:'Business valuation and financing',
  parts:[
    { id:'(a)', marks:7, prompt:'<strong>Calculate</strong> the Enterprise Value and Equity Value of Island Beverages PLC.',
      answer:`1. PV of Forecast FCFF (Years 1–3):
• Y1: 50 × 0.8929 = 44.65m
• Y2: 60 × 0.7972 = 47.83m
• Y3: 70 × 0.7118 = 49.83m
  Sum (Y1–Y3) = **Rs. 142.31m**

2. Terminal Value at end of Year 3 (Gordon Growth on Y3 FCFF):
• TV₃ = [70 × (1 + 0.04)] / (0.12 − 0.04) = 72.80 / 0.08 = **Rs. 910.0m**
• PV of TV₃ = 910.0 × 0.7118 = **Rs. 647.74m**

3. Enterprise Value & Equity Value:
• **Enterprise Value** = 142.31 + 647.74 = **Rs. 790.05 million**
• **Equity Value** = Enterprise Value − Debt + Cash = 790.05 − 180 + 20 = **Rs. 630.05 million**.`,
      why:`• Critical DCF steps: (1) Terminal value is discounted from Year 3 (0.7118), NOT Year 4; (2) Subtract Net Debt (Debt 180 − Cash 20 = 160m) from Enterprise Value to get Equity Value.` },
    { id:'(b)', marks:3, prompt:'<strong>Explain</strong> why Terminal Value often dominates DCF valuations and one sensitivity check to perform.',
      answer:`Terminal Value represents 82% of Enterprise Value here (647.74 / 790.05) because most value lies in perpetual cash flows beyond Year 3. Always run sensitivity analysis on the **perpetual growth rate (g)** and **WACC** (note: g cannot exceed long-run GDP growth).`,
      why:`• Exam tip: Highlighting the 82% TV concentration shows strong commercial judgement.` }
  ]
}],

['M','Working capital',10,
`<p><strong>Ceylon Agro Mills</strong> uses <strong>40,000 kg</strong> of packaging film evenly per year (current purchase price = <strong>Rs. 250/kg</strong>). Ordering cost = <strong>Rs. 8,000 per order</strong>; annual holding cost = <strong>Rs. 40 per kg per year</strong>. The supplier offers a <strong>2% bulk discount</strong> if Ceylon Agro orders in batches of <strong>10,000 kg</strong>.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q19',
  title:'Ceylon Agro Mills — EOQ & Bulk Purchase Discount Trade-Off',
  theoryKey:'Working capital',
  parts:[
    { id:'(a)', marks:7, prompt:'<strong>Calculate</strong> the Economic Order Quantity (EOQ) and determine whether Ceylon Agro should accept the 2% bulk discount.',
      answer:`1. EOQ = √[(2 × D × Co) / Ch] = √[(2 × 40,000 × 8,000) / 40] = √16,000,000 = **4,000 kg**.

2. Total Annual Cost at EOQ (4,000 kg → 10 orders/yr):
• Purchase cost: 40,000 × 250 = Rs. 10,000,000
• Ordering cost: (40,000/4,000) × 8,000 = Rs. 80,000
• Holding cost: (4,000/2) × 40 = Rs. 80,000
• **Total Cost (EOQ) = Rs. 10,160,000**

3. Total Annual Cost with 2% Discount (10,000 kg → 4 orders/yr; price = 250 × 0.98 = Rs. 245):
• Purchase cost: 40,000 × 245 = Rs. 9,800,000
• Ordering cost: (40,000/10,000) × 8,000 = Rs. 32,000
• Holding cost: (10,000/2) × 40 = Rs. 200,000
• **Total Cost (10,000 kg) = Rs. 10,032,000**

Decision: **Accept the bulk discount** — it saves **Rs. 128,000 per year** (10,160,000 − 10,032,000).`,
      why:`• Key EOQ check: At EOQ (4,000 kg), Ordering Cost (80,000) ALWAYS equals Holding Cost (80,000)! And when evaluating bulk discounts, you MUST include the total purchase price (Rs. 10m vs 9.8m).` },
    { id:'(b)', marks:3, prompt:'<strong>State</strong> three (03) assumptions/risks of ordering 10,000 kg (3 months\' supply) at once.',
      answer:`1. Warehouse storage space and spoilage/obsolescence risk over 3 months.
2. Working capital cash tied up in higher average stock (5,000 kg vs 2,000 kg).
3. EOQ assumes constant demand and fixed lead times—if demand drops, excess stock remains.`,
      why:`• Exam tip: Link inventory size to warehouse capacity and cash flow.` }
  ]
}],

['M','Relevant costing',10,
`<p><strong>Serendib Appliances PLC</strong> makes <strong>10,000 units</strong> of Component C internally per year. Internal unit cost: Direct material Rs. 300, Direct labour Rs. 200, Variable overhead Rs. 100, Directly attributable fixed setup cost (saved if outsourced) Rs. 500,000/year, Allocated general factory fixed overhead Rs. 1,500,000/year. An external supplier offers Component C at <strong>Rs. 680/unit</strong>. Outsourcing frees up assembly space that could earn <strong>Rs. 900,000/year</strong> contribution from a new product.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q20',
  title:'Serendib Appliances PLC — Make vs Buy (Outsourcing) Decision',
  theoryKey:'Relevant costing',
  parts:[
    { id:'(a)', marks:6, prompt:'<strong>Determine</strong> on financial grounds whether Serendib should continue making Component C or outsource it.',
      answer:`• Relevant Cost of **MAKING** 10,000 units internally:
  - Variable costs (300 + 200 + 100 = Rs. 600 × 10,000): Rs. 6,000,000
  - Avoidable setup fixed cost: Rs. 500,000
  - Opportunity cost of lost space contribution: Rs. 900,000
  - Allocated general fixed overhead (Rs. 1.5m): **Rs. 0** (unavoidable/sunk!)
  Total Relevant Cost of Making = **Rs. 7,400,000** (Rs. 740/unit)

• Cost of **BUYING** from external supplier:
  10,000 × Rs. 680 = **Rs. 6,800,000**

Decision: **OUTSOURCE (Buy)** — saves **Rs. 600,000 per year** (7,400,000 − 6,800,000).`,
      why:`• Notice how WITHOUT the Rs. 900,000 opportunity cost, making (Rs. 6.5m) would be cheaper than buying (Rs. 6.8m)! Always include the opportunity cost of freed capacity.` },
    { id:'(b)', marks:4, prompt:'<strong>Discuss</strong> four (04) strategic and quality risks of outsourcing Component C.',
      answer:`1. Supplier reliability & lead-time delays halting final appliance assembly.
2. Loss of quality control and potential customer warranty claims.
3. Future price hikes once internal tooling/skilled labour is dismantled (lock-in).
4. Staff redundancy costs and impact on workforce morale.`,
      why:`• Exam tip: Mentioning lock-in after dismantling internal capacity is a classic Corporate Level point.` }
  ]
}]
);
