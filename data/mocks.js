// Full 100-Mark Mock Exams (2 per subject: CL-25-1 & CL-25-2)
// Structure: Section A (5 compulsory x 10m = 50m) + Section B (3 x 25m, answer any 2 = 50m)
const MOCKS = {
  F: [
    {
      id: 'F-M1',
      title: 'CL-25-1 Mock Exam 1 — Advanced Corporate Financial Reporting',
      subtitle: '100 Marks · Reading: 15 min · Writing: 3 hours · Open Book',
      badge: 'Advanced Level',
      secA: [
        ['F','Sustainability reporting',10,
`<p><strong>Ceylon Marine Exports PLC</strong> operates fish processing plants along the southern coast. Under <strong>SLFRS S2 (Climate-Related Disclosures)</strong>, management identified: (1) Rising sea temperatures may reduce tuna catch by 15% over 5 years, cutting annual EBITDA by <strong>Rs. 35m</strong> (current PBT = Rs. 400m); (2) A new EU carbon border tariff on refrigerated air-freight will add <strong>Rs. 18m/year</strong> in transition costs; (3) The board wants to report only its coastal mangrove restoration project.</p>`,
`See parts (a)-(b).`,
{ paper:'CL-25-1 Mock 1', section:'Section A', qno:'Question 01', title:'Ceylon Marine Exports — SLFRS S2 Physical & Transition Risks', theoryKey:'Sustainability reporting',
  parts:[
    { id:'(a)', marks:6, prompt:'<strong>Classify</strong> the risks under SLFRS S2 and <strong>evaluate</strong> their materiality and disclosure requirements (Governance, Strategy, Risk Management, Metrics & Targets).',
      answer:`• Classification: (1) Rising sea temperature = **Chronic physical risk** (Rs. 35m/yr = 8.75% of PBT, highly material); (2) EU carbon border tariff = **Transition risk (policy/regulatory)** (Rs. 18m/yr = 4.5% of PBT, material due to multi-year strategic impact).
• SLFRS S2 4-pillar disclosures: Governance (board oversight of climate risks), Strategy (cash-flow impact & climate scenario analysis), Risk Management (integration into enterprise risk), Metrics & Targets (Scope 1, 2 & 3 GHG emissions and transition targets).`,
      why:`• Why SLFRS S2 separates physical vs transition risks: Investors need to see both operational vulnerability (weather/ecosystems) and policy/market shifts (carbon taxes).` },
    { id:'(b)', marks:4, prompt:'<strong>Critique</strong> the board\'s proposal to disclose only the mangrove restoration project.',
      answer:`Reporting only positive initiatives violates SLFRS S1/S2's **faithful representation** and **completeness** principles (**greenwashing**). Material negative physical and transition risks that could affect enterprise value MUST be disclosed equally.`,
      why:`• Exam trap: Selective "good news" disclosure is a major compliance and ethical failure.` }
  ]
}],
        ['F','SLFRS 9 Financial instruments',10,
`<p><strong>Lanka Agro Credit PLC</strong> holds a <strong>Rs. 100 million</strong> corporate loan (amortised cost, 10% effective interest rate) to a tea exporter. At 31 March 2026, the borrower missed two scheduled repayments and entered debt restructuring (<strong>Stage 3 — credit-impaired</strong>). Expected recoverable cash flows: Rs. 35m in 1 year and Rs. 40m in 2 years (10% discount factors: Y1 = 0.9091, Y2 = 0.8264). Prior Stage 1 ECL allowance was <strong>Rs. 2 million</strong>.</p>`,
`See parts (a)-(b).`,
{ paper:'CL-25-1 Mock 1', section:'Section A', qno:'Question 02', title:'Lanka Agro Credit — SLFRS 9 Stage 3 Credit-Impaired Loan', theoryKey:'SLFRS 9 Financial instruments',
  parts:[
    { id:'(a)', marks:6, prompt:'<strong>Calculate</strong> the lifetime ECL impairment loss for the year ended 31 March 2026 and the net carrying amount of the loan.',
      answer:`• PV of expected cash flows = (35m × 0.9091) + (40m × 0.8264) = 31.82m + 33.06m = **Rs. 64.88 million**
• Required Lifetime ECL = 100.00 − 64.88 = **Rs. 35.12 million**
• Additional impairment charge in P&L = 35.12 − 2.00 (opening allowance) = **Rs. 33.12 million**
• Net carrying amount at 31 March 2026 = **Rs. 64.88 million**.`,
      why:`• Why we discount at the ORIGINAL effective interest rate (10%): Under SLFRS 9, credit losses are measured using the original EIR, not a current market rate.` },
    { id:'(b)', marks:4, prompt:'<strong>Explain</strong> how interest revenue must be calculated in the NEXT financial year (FY 2026/27) under Stage 3.',
      answer:`Because the loan is **Stage 3 (credit-impaired)**, interest revenue in FY 2026/27 must be calculated on the **net carrying amount** (amortised cost after ECL = Rs. 64.88m × 10% = **Rs. 6.49m**), NOT on the gross carrying amount (Rs. 100m)!`,
      why:`• Key Stage 1/2 vs Stage 3 rule: Stages 1 & 2 calculate interest on *gross* carrying amount; Stage 3 switches to *net* carrying amount.` }
  ]
}],
        ['F','SLFRS 15 Revenue',10,
`<p><strong>Colombo Cloud Systems PLC</strong> signed a 2-year contract on <strong>1 April 2025</strong> to deliver a server (stand-alone selling price <strong>Rs. 12m</strong>) and 2 years of cloud maintenance (stand-alone selling price <strong>Rs. 4m/year</strong>, total Rs. 8m) for a bundled price of <strong>Rs. 18 million</strong> (paid upfront). On <strong>1 April 2026</strong>, the customer added 1 extra year of maintenance for <strong>Rs. 3.5 million</strong> (stand-alone price at that date = Rs. 4m).</p>`,
`See parts (a)-(b).`,
{ paper:'CL-25-1 Mock 1', section:'Section A', qno:'Question 03', title:'Colombo Cloud Systems — SLFRS 15 Bundled Contract & Modification', theoryKey:'SLFRS 15 Revenue',
  parts:[
    { id:'(a)', marks:6, prompt:'<strong>Allocate</strong> the Rs. 18m transaction price and show revenue and contract liability for FY 2025/26.',
      answer:`• Total stand-alone selling prices = 12m (server) + 8m (2-yr maintenance) = **Rs. 20m**
• Allocation of Rs. 18m (90% of stand-alone):
  - Server (point in time, 1 Apr 2025): (12/20) × 18m = **Rs. 10.8m**
  - Maintenance (over 2 years): (8/20) × 18m = **Rs. 7.2m** (Rs. 3.6m/year)
• FY 2025/26 Revenue = 10.8 + 3.6 = **Rs. 14.4 million**
• Contract Liability at 31 March 2026 = 18.0 − 14.4 = **Rs. 3.6 million**.`,
      why:`• Why allocate on stand-alone prices: The Rs. 2m bundle discount (20m → 18m) is spread proportionally across all performance obligations.` },
    { id:'(b)', marks:4, prompt:'<strong>Determine</strong> how the 1 April 2026 contract modification (Rs. 3.5m for 1 extra year) is accounted for.',
      answer:`The extra 1 year of maintenance is **distinct** from prior services, and Rs. 3.5m approximates its stand-alone price (within normal discount/margin) OR if not at stand-alone price:
• **If NOT at stand-alone price (3.5m < 4m):** Accounted for **prospectively** as a termination of the old contract and creation of a new contract! Blend remaining deferred revenue (Rs. 3.6m) + new Rs. 3.5m = **Rs. 7.1m** spread equally over the remaining **2 years** = **Rs. 3.55m/year**.`,
      why:`• SLFRS 15 modification rule: Distinct + stand-alone price = separate contract; Distinct + NOT stand-alone price = prospective termination & blend.` }
  ]
}],
        ['F','LKAS 33 EPS',10,
`<p><strong>Ratnapura Gems PLC</strong> had <strong>8,000,000 shares</strong> on 1 April 2025 (market price Rs. 60). On <strong>1 July 2025</strong>, it made a <strong>1-for-4 rights issue at Rs. 40</strong>. Profit after tax = <strong>Rs. 54 million</strong>. On 1 April 2025, directors also held <strong>1,000,000 share options</strong> exercisable at <strong>Rs. 35</strong> (average market price after rights = Rs. 56).</p>`,
`See parts (a)-(b).`,
{ paper:'CL-25-1 Mock 1', section:'Section A', qno:'Question 04', title:'Ratnapura Gems PLC — Rights Issue Basic EPS & Options Diluted EPS', theoryKey:'LKAS 33 EPS',
  parts:[
    { id:'(a)', marks:5, prompt:'<strong>Calculate</strong> Basic EPS for the year ended 31 March 2026.',
      answer:`• TERP = [(4 × 60) + (1 × 40)] / 5 = 280 / 5 = **Rs. 56.00**
• Bonus factor = Cum-rights price / TERP = 60 / 56 = **1.0714**
• Weighted average shares:
  - Apr–Jun (3/12): 8,000,000 × (3/12) × (60/56) = 2,142,857
  - Jul–Mar (9/12): 10,000,000 × (9/12) = 7,500,000
  - Total WANOS = **9,642,857 shares**
• Basic EPS = 54,000,000 / 9,642,857 = **Rs. 5.60 per share**.`,
      why:`• Why multiply pre-rights shares by 60/56: To adjust for the "bonus element" embedded in a discounted rights issue.` },
    { id:'(b)', marks:5, prompt:'<strong>Calculate</strong> Diluted EPS for the year ended 31 March 2026.',
      answer:`• Options (1,000,000 @ Rs. 35; avg market price Rs. 56):
  - Proceeds = 1,000,000 × 35 = Rs. 35,000,000
  - Shares buyable at market = 35,000,000 / 56 = 625,000 shares
  - Free ("bonus") dilutive shares = 1,000,000 − 625,000 = **375,000 shares**
• Diluted WANOS = 9,642,857 + 375,000 = **10,017,857 shares**
• Diluted EPS = 54,000,000 / 10,017,857 = **Rs. 5.39 per share**.`,
      why:`• Treasury stock method: Options are dilutive whenever exercise price (35) < average market price (56).` }
  ]
}],
        ['F','SLFRS 5 Held for sale',10,
`<p><strong>Lanka Packaging PLC</strong> decided on <strong>1 January 2026</strong> to sell a subsidiary division as a disposal group. Carrying amounts at 1 Jan 2026: Goodwill Rs. 40m, PPE Rs. 160m, Inventory Rs. 50m, Trade payables (Rs. 30m) → Net CA = <strong>Rs. 220m</strong>. FVLCS of the disposal group = <strong>Rs. 165m</strong> on 1 Jan 2026, and <strong>Rs. 155m</strong> on 31 March 2026.</p>`,
`See parts (a)-(b).`,
{ paper:'CL-25-1 Mock 1', section:'Section A', qno:'Question 05', title:'Lanka Packaging PLC — SLFRS 5 Disposal Group Impairment', theoryKey:'SLFRS 5 Held for sale',
  parts:[
    { id:'(a)', marks:6, prompt:'<strong>Calculate</strong> and allocate the impairment loss on 1 January 2026 and 31 March 2026.',
      answer:`• 1 Jan 2026 impairment = 220m − 165m = **Rs. 55m**:
  1. Write off Goodwill in full: **Rs. 40m** (Goodwill → 0)
  2. Remaining **Rs. 15m** allocated to non-current assets within SLFRS 5 scope (**PPE** only, NOT Inventory or Payables!): PPE = 160 − 15 = **Rs. 145m**.
• 31 Mar 2026 further impairment = 165m − 155m = **Rs. 10m** → reduces PPE to **Rs. 135m**.`,
      why:`• Critical SLFRS 5 rule: Inventory (LKAS 2) and liabilities are outside SLFRS 5 measurement scope—allocate disposal-group impairment to Goodwill first, then PPE!` },
    { id:'(b)', marks:4, prompt:'<strong>Explain</strong> how the disposal group is presented in the SOFP and Statement of Profit or Loss.',
      answer:`• **SOFP:** Present all assets of the disposal group separately as a single line under Current Assets (*Assets classified as held for sale*: 135 + 50 = Rs. 185m) and liabilities separately under Current Liabilities (Rs. 30m)—never net them off!
• **P&L:** If it represents a separate major line of business/geographical area, present post-tax profit/loss + impairment as a single line under **Discontinued Operations**.`,
      why:`• Never offset held-for-sale assets and liabilities on the face of the SOFP.` }
  ]
}]
      ],
      secB: [
        // Reuse 3 rich 25-mark Section B questions from Dec 2026 / Practice Paper
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Practice Q1'),
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 07'),
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 08')
      ]
    },
    {
      id: 'F-M2',
      title: 'CL-25-1 Mock Exam 2 — Full Corporate Level Paper',
      subtitle: '100 Marks · Reading: 15 min · Writing: 3 hours · Open Book',
      badge: 'Official Pattern',
      secA: [
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 01'),
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 02'),
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 03'),
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 04'),
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 05')
      ],
      secB: [
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 06'),
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 07'),
        W.find(x=>x[0]=='F'&&x[5]&&x[5].qno=='Question 08')
      ]
    }
  ],
  M: [
    {
      id: 'M-M1',
      title: 'CL-25-2 Mock Exam 1 — Advanced Management Accounting & Finance',
      subtitle: '100 Marks · Reading: 15 min · Writing: 3 hours · Closed Book',
      badge: 'Advanced Level',
      secA: [
        ['M','Planning and variances',10,
`<p><strong>Ceylon Polymers Ltd</strong> set an original standard of <strong>2.0 kg</strong> of resin per unit at <strong>Rs. 100/kg</strong>. Due to a global crude oil shock, the realistic revised standard should have been <strong>2.1 kg</strong> at <strong>Rs. 110/kg</strong>. Actual production of <strong>1,000 units</strong> used <strong>2,050 kg</strong> bought at <strong>Rs. 112/kg</strong>.</p>`,
`See parts (a)-(b).`,
{ paper:'CL-25-2 Mock 1', section:'Section A', qno:'Question 01', title:'Ceylon Polymers — Planning & Operational Variances', theoryKey:'Planning and variances',
  parts:[
    { id:'(a)', marks:6, prompt:'<strong>Calculate</strong> the total Planning Variance and the Operational Price & Operational Usage Variances.',
      answer:`• Original standard for 1,000 units: 2,000 kg × Rs. 100 = Rs. 200,000
• Revised standard for 1,000 units: 2,100 kg × Rs. 110 = Rs. 231,000
• **Planning Variance** = 231,000 − 200,000 = **Rs. 31,000 Adverse**
• **Operational Price Variance** = (110 − 112) × 2,050 = **Rs. 4,100 Adverse**
• **Operational Usage Variance** = (2,100 − 2,050) × 110 = **Rs. 5,500 Favourable**
(Check: Net Operational = +1,400 F; Total Variance = 200,000 − 229,600 = 29,600 A = 31,000 A + 1,400 F!).`,
      why:`• Why separate planning vs operational: Managers cannot control global oil shocks (planning variance); they should only be judged on operational variances!` },
    { id:'(b)', marks:4, prompt:'<strong>Assess</strong> the performance of the Purchasing and Production managers.',
      answer:`• **Purchasing Manager:** Paid Rs. 2/kg above the revised market price (Rs. 4,100 A)—slightly underperformed, though check if urgent delivery or higher grade caused it.
• **Production Manager:** Used 50 kg less than the revised standard (Rs. 5,500 F)—strong operational efficiency, provided product quality was maintained.`,
      why:`• Always evaluate managers on operational variances only.` }
  ]
}],
        ['M','Cost of capital',10,
`<p><strong>Serendib Logistics PLC</strong> (gearing 30% debt, 70% equity; corporate tax <strong>30%</strong>) plans to diversify into renewable solar power. Proxy listed solar company <strong>SolarCo PLC</strong> has an equity beta of <strong>1.50</strong> and gearing of <strong>40% debt, 60% equity</strong>. Risk-free rate = <strong>7%</strong>, market risk premium = <strong>8%</strong>, pre-tax cost of debt = <strong>10%</strong>.</p>`,
`See parts (a)-(b).`,
{ paper:'CL-25-2 Mock 1', section:'Section A', qno:'Question 02', title:'Serendib Logistics — Proxy Beta Ungearing, Regearing & Project WACC', theoryKey:'Cost of capital',
  parts:[
    { id:'(a)', marks:7, prompt:'<strong>Calculate</strong> the project-specific WACC for the solar diversification project (assume debt beta = 0).',
      answer:`1. Ungear SolarCo's equity beta:
• βa = 1.50 × [60 / (60 + 40 × (1 − 0.30))] = 1.50 × (60 / 88) = **1.023**

2. Regear to Serendib's gearing (70% equity, 30% debt):
• βe = 1.023 × [(70 + 30 × 0.70) / 70] = 1.023 × (91 / 70) = **1.330**

3. Project Cost of Equity (CAPM):
• Ke = 7% + 1.330 × 8% = **17.64%**

4. Project WACC:
• Kd(after-tax) = 10% × (1 − 0.30) = 7.00%
• Project WACC = (0.70 × 17.64%) + (0.30 × 7.00%) = 12.35% + 2.10% = **14.45%**.`,
      why:`• Why we cannot use Serendib's existing WACC: Solar power has different systematic business risk from logistics, so we must strip out SolarCo's gearing, then re-apply Serendib's gearing.` },
    { id:'(b)', marks:3, prompt:'<strong>State</strong> two (02) limitations of using CAPM and proxy betas in practice.',
      answer:`1. Proxy firms rarely operate purely in the target project's exact business segment.
2. CAPM is a single-period model assuming zero bankruptcy costs and constant betas over time.`,
      why:`• Exam tip: Mentioning beta estimation noise and impure proxies scores well.` }
  ]
}],
        ['M','Strategic management accounting',10,
`<p><strong>Lanka MedDevice (Pvt) Ltd</strong> manufactures two surgical kits: Kit X (contribution <strong>Rs. 300</strong>, uses <strong>2 machine hours</strong>, max demand <strong>3,000</strong>) and Kit Y (contribution <strong>Rs. 400</strong>, uses <strong>4 machine hours</strong>, max demand <strong>2,000</strong>). Only <strong>10,000 machine hours</strong> are available this quarter.</p>`,
`See parts (a)-(c).`,
{ paper:'CL-25-2 Mock 1', section:'Section A', qno:'Question 03', title:'Lanka MedDevice — Limiting Factor Optimisation & Shadow Price', theoryKey:'Strategic management accounting',
  parts:[
    { id:'(a)', marks:5, prompt:'<strong>Determine</strong> the optimal production plan and maximum total contribution.',
      answer:`• Contribution per machine hour:
  - Kit X: 300 / 2 = **Rs. 150/hr** (Rank 1)
  - Kit Y: 400 / 4 = **Rs. 100/hr** (Rank 2)
• Allocation of 10,000 hours:
  - Make 3,000 Kit X → uses 6,000 hrs → Cont = 3,000 × 300 = Rs. 900,000
  - Remaining 4,000 hrs → Make 4,000 / 4 = **1,000 Kit Y** → Cont = 1,000 × 400 = Rs. 400,000
• **Maximum Contribution = Rs. 1,300,000**.`,
      why:`• Always rank by contribution per unit of the *scarce resource* (machine hours), never by contribution per unit!` },
    { id:'(b)', marks:2, prompt:'<strong>State</strong> the shadow price of one extra machine hour.',
      answer:`**Rs. 100 per machine hour** (the contribution earned by making 0.25 more units of Kit Y while Kit Y demand remains unmet, up to 4,000 extra hours).`,
      why:`• Shadow price = maximum *extra* premium above normal hourly cost worth paying.` },
    { id:'(c)', marks:3, prompt:'<strong>Explain</strong> three (03) non-financial factors before cutting Kit Y output.',
      answer:`1. Hospital contract penalties or loss of key customers who buy Kit X and Kit Y together.
2. Possibility of subcontracting Kit Y or running overtime shifts (if overtime premium < Rs. 100/hr).
3. Staff morale and quality risks from running at 100% bottleneck utilisation.`,
      why:`• Link non-financials to linked sales and subcontracting.` }
  ]
}],
        ['M','Extra: Risk management',10,
`<p><strong>Ceylon Tea Exports PLC</strong> expects to receive <strong>EUR 400,000</strong> in 3 months. Spot = <strong>Rs. 330/EUR</strong>; 3-month forward = <strong>Rs. 334/EUR</strong>. EUR borrowing rate = <strong>4% p.a.</strong> (1% for 3 months); LKR deposit rate = <strong>12% p.a.</strong> (3% for 3 months).</p>`,
`See parts (a)-(b).`,
{ paper:'CL-25-2 Mock 1', section:'Section A', qno:'Question 04', title:'Ceylon Tea Exports — Export Receivable Money Market vs Forward Hedge', theoryKey:'Risk management',
  parts:[
    { id:'(a)', marks:7, prompt:'<strong>Compare</strong> the LKR proceeds in 3 months under: (i) Forward Contract, and (ii) Money Market Hedge.',
      answer:`(i) Forward Contract: 400,000 × 334 = **Rs. 133,600,000**

(ii) Money Market Hedge (for a EUR RECEIVABLE: Borrow EUR → Convert Spot → Deposit LKR):
• Borrow EUR today: 400,000 / 1.01 = **EUR 396,039.60** (EUR 400,000 receipt repays loan + 1% interest).
• Convert Spot at 330: 396,039.60 × 330 = **Rs. 130,693,069**
• Deposit LKR at 3% for 3 months: 130,693,069 × 1.03 = **Rs. 134,613,861**.

Comparison: The **Money Market Hedge** yields **Rs. 1,013,861 more** than the Forward Contract!`,
      why:`• Note the opposite direction from an import payable: For an export *receivable*, borrow foreign currency today and deposit local currency.` },
    { id:'(b)', marks:3, prompt:'<strong>Explain</strong> two (02) internal hedging methods Ceylon Tea could also use.',
      answer:`1. **Invoicing in LKR (or USD):** Shifts FX risk to the buyer (though buyers may demand a price discount).
2. **Matching / Netting:** Offset EUR export receipts against EUR machinery/fertiliser import payments.`,
      why:`• Internal methods avoid bank spreads and transaction fees.` }
  ]
}],
        ['M','Budgeting',10,
`<p><strong>Lanka MedCare (Pvt) Ltd</strong> operates a private hospital that currently evaluates department heads solely on monthly profit against an incremental last-year+5% budget. Patient complaints and nurse turnover have risen sharply over the past year, and managers routinely spend remaining budgets every March.</p>`,
`See parts (a)-(b).`,
{ paper:'CL-25-2 Mock 1', section:'Section A', qno:'Question 05', title:'Lanka MedCare — Incremental Budgeting Flaws & Balanced Scorecard', theoryKey:'Budgeting',
  parts:[
    { id:'(a)', marks:4, prompt:'<strong>Evaluate</strong> the behavioural and operational problems of Lanka MedCare\'s current budgeting and reward system.',
      answer:`• **Incremental slack & "use-it-or-lose-it" spending:** Padding budgets and March spending sprees waste cash.
• **Short-termism & dysfunctional cuts:** Profit-only rewards encourage cutting nursing staff/training and clinical quality, directly driving up nurse turnover and patient complaints.`,
      why:`• Always link budget gaming directly to the symptoms in the scenario.` },
    { id:'(b)', marks:6, prompt:'<strong>Design</strong> a Balanced Scorecard (1 objective & 1 KPI per perspective) and explain the cause-and-effect chain.',
      answer:`• **Learning & Growth:** Retain skilled nurses → KPI: Nurse turnover % / training hours.
• **Internal Process:** Reduce patient delays → KPI: Average ER/OPD waiting time & clinical error rate.
• **Customer:** Improve patient trust → KPI: Patient satisfaction score & complaints per 1,000 visits.
• **Financial:** Sustainable margin → KPI: Operating profit margin / ROCE.
• **Cause-and-effect:** Retained, trained nurses → faster, safer care → higher patient satisfaction & repeat visits → sustainable financial returns.`,
      why:`• A Balanced Scorecard is a *causal chain*, not four disconnected lists.` }
  ]
}]
      ],
      secB: [
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Practice Q4'),
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 07'),
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 08')
      ]
    },
    {
      id: 'M-M2',
      title: 'CL-25-2 Mock Exam 2 — Full Corporate Level Paper',
      subtitle: '100 Marks · Reading: 15 min · Writing: 3 hours · Closed Book',
      badge: 'Official Pattern',
      secA: [
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 01'),
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 02'),
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 03'),
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 04'),
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 05')
      ],
      secB: [
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 06'),
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 07'),
        W.find(x=>x[0]=='M'&&x[5]&&x[5].qno=='Question 08')
      ]
    }
  ]
};
