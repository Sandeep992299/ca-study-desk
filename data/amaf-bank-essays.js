// CL-25-2 Advanced Management Accounting & Finance — 15 Full Corporate Level Exam Essays
W.push(
['M','Responsibility accounting',10,
`<p><strong>Serendib Foods PLC</strong> evaluates its Northern Division on Return on Investment (ROI). Current Northern Division results: Operating profit = <strong>Rs. 300 million</strong>; Capital employed = <strong>Rs. 1,500 million</strong>. The group's cost of capital is <strong>15%</strong>.</p>
<p>The divisional manager is offered an expansion project requiring <strong>Rs. 500 million</strong> of capital and generating <strong>Rs. 90 million</strong> annual operating profit. Separately, Northern Division expensed <strong>Rs. 40 million</strong> on brand-building advertising this year, which is expected to benefit <strong>4 years</strong> equally (starting this year). Ignore tax.</p>`,
`See structured parts (a)-(c).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q01',
  title:'Serendib Foods PLC — ROI, Residual Income & EVA',
  theoryKey:'Responsibility accounting',
  parts:[
    {
      id:'(a)', marks:4,
      prompt:'<strong>Calculate</strong> ROI and Residual Income (RI) before and after the expansion project, and advise on goal congruence.',
      answer:`• Current Division: ROI = 300 / 1,500 = **20.0%** | RI = 300 − (15% × 1,500) = **Rs. 75.0m**
• New Project alone: ROI = 90 / 500 = **18.0%** (> 15% hurdle!) | RI = 90 − (15% × 500) = **+Rs. 15.0m**
• Combined Division: ROI = 390 / 2,000 = **19.5%** (falls from 20%!) | RI = 75 + 15 = **Rs. 90.0m**

Goal congruence advice: Under **ROI**, the manager may **reject** the project because it dilutes divisional ROI from 20.0% to 19.5%—even though it earns 18% above the 15% cost of capital! Under **RI**, RI rises from Rs. 75m to Rs. 90m, aligning the manager with shareholder wealth.`,
      why:`• Why ROI causes dysfunctional rejection: Any project earning between the cost of capital (15%) and the division's existing ROI (20%) lowers average ROI despite adding positive economic value.`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Calculate</strong> Northern Division\'s Economic Value Added (EVA) on the current position using the advertising adjustment (closing capital).',
      answer:`• Reported profit: Rs. 300m
• Add back expensed brand advertising: +Rs. 40m
• Less 1 year's amortisation (40m / 4 yrs): −Rs. 10m
  → **NOPAT** = 300 + 40 − 10 = **Rs. 330m**
• Adjusted Capital Employed = 1,500 + (40 − 10 unamortised) = **Rs. 1,530m**
• Capital charge = 15% × 1,530m = **Rs. 229.5m**
• **EVA** = 330.0 − 229.5 = **Rs. 100.5 million**.`,
      why:`• Why EVA capitalises brand-building/R&D: Accounting rules expense advertising immediately, encouraging managers to slash long-term brand spend. EVA spreads the cost over its 4-year benefit.`
    },
    {
      id:'(c)', marks:2,
      prompt:'<strong>State</strong> two (02) practical limitations of EVA.',
      answer:`1. Complexity: Requires numerous accounting adjustments (R&D, advertising, goodwill, leases) that operational managers may find hard to understand.
2. Absolute rupee figure: Like RI, EVA does not adjust for divisional size, making direct comparisons between large and small divisions harder without target-setting.`,
      why:`• Exam tip: Keep limitations concise and practical.`
    }
  ]
}],

['M','Investment and valuation',10,
`<p><strong>Lanka Infra PLC</strong> has a strict capital budget limit of <strong>Rs. 100 million</strong> this year. Four independent projects are available (none can be repeated or delayed):</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>Project</th><th class="num">Initial investment (Rs. m)</th><th class="num">NPV (Rs. m)</th></tr>
<tr><td>P</td><td class="num">40</td><td class="num">14</td></tr>
<tr><td>Q</td><td class="num">60</td><td class="num">18</td></tr>
<tr><td>R</td><td class="num">30</td><td class="num">12</td></tr>
<tr><td>S</td><td class="num">50</td><td class="num">11</td></tr>
</table></div>`,
`See structured parts (a)-(c).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q02',
  title:'Lanka Infra PLC — Capital Rationing (Divisible vs Indivisible)',
  theoryKey:'Investment and valuation',
  parts:[
    {
      id:'(a)', marks:4,
      prompt:'<strong>Determine</strong> the optimal investment plan and total NPV if the projects are <strong>divisible</strong>.',
      answer:`Rank by Profitability Index (NPV per Rs. 1 invested):
• R: 12 / 30 = **0.40** (Rank 1)
• P: 14 / 40 = **0.35** (Rank 2)
• Q: 18 / 60 = **0.30** (Rank 3)
• S: 11 / 50 = **0.22** (Rank 4)

Allocation of Rs. 100m:
• Take 100% of R: Rs. 30m → NPV = 12.0m
• Take 100% of P: Rs. 40m → NPV = 14.0m
• Remaining budget = 100 − 70 = Rs. 30m → Take **50% of Q** (30/60) → NPV = 0.5 × 18 = 9.0m
Total Maximum NPV = 12.0 + 14.0 + 9.0 = **Rs. 35.0 million**.`,
      why:`• Why we rank by NPV / Investment (not raw NPV): Under capital rationing, we must maximise NPV *per rupee* of the scarce resource (capital).`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Determine</strong> the optimal plan if the projects are <strong>indivisible</strong>.',
      answer:`Test all feasible combinations ≤ Rs. 100m:
• P + Q = Rs. 100m → NPV = 14 + 18 = **Rs. 32.0m** ✅
• R + Q = Rs. 90m → NPV = 12 + 18 = **Rs. 30.0m**
• R + P = Rs. 70m → NPV = 12 + 14 = **Rs. 26.0m**
• P + S = Rs. 90m → NPV = 14 + 11 = **Rs. 25.0m**
• R + S = Rs. 80m → NPV = 12 + 11 = **Rs. 23.0m**
Optimal indivisible plan: **Projects P and Q**, yielding **Rs. 32.0 million** NPV.`,
      why:`• Common mistake: Using the Profitability Index ranking (R + P = 70m, leaving 30m unspent!) for indivisible projects—you MUST test combinations!`
    },
    {
      id:'(c)', marks:2,
      prompt:'<strong>Distinguish</strong> between hard and soft capital rationing.',
      answer:`• **Hard capital rationing:** External capital markets refuse to supply funds (e.g., credit crunch, high perceived default risk).
• **Soft capital rationing:** Internal limit imposed by management/board (e.g., to preserve control, avoid excessive debt, or manage organisational capacity).`,
      why:`• Exam tip: Soft rationing is self-imposed and can be relaxed if an exceptional project arises.`
    }
  ]
}],

['M','Cost of capital',10,
`<p><strong>Ceylon Power PLC</strong> is financed as follows (at market values): Ordinary equity = <strong>Rs. 600 million</strong> (equity beta = <strong>1.2</strong>); 10% Irredeemable Debt = <strong>Rs. 400 million</strong> (trading at <strong>Rs. 80</strong> per Rs. 100 nominal; market value already Rs. 400m). Risk-free rate = <strong>6%</strong>, market risk premium = <strong>8%</strong>, corporate tax rate = <strong>30%</strong>.</p>`,
`See structured parts (a)-(c).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q03',
  title:'Ceylon Power PLC — CAPM, Cost of Debt, WACC & Project Risk',
  theoryKey:'Cost of capital',
  parts:[
    {
      id:'(a)', marks:6,
      prompt:'<strong>Calculate</strong> the cost of equity, after-tax cost of debt, and Weighted Average Cost of Capital (WACC).',
      answer:`1. Cost of Equity (CAPM):
• Ke = Rf + β × (Rm − Rf) = 6% + 1.2 × 8% = 6% + 9.6% = **15.60%**

2. After-tax Cost of Irredeemable Debt:
• Kd(after-tax) = [Interest × (1 − T)] / Market price = [10 × (1 − 0.30)] / 80 = 7 / 80 = **8.75%**

3. WACC (Total Market Value = 600 + 400 = Rs. 1,000m):
• WACC = (600/1,000 × 15.60%) + (400/1,000 × 8.75%)
  = 9.36% + 3.50% = **12.86%**.`,
      why:`• Common mistake: Using the 10% coupon rate (or 7% post-tax on nominal 100) instead of dividing by the market price (Rs. 80)!`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Explain</strong> when Ceylon Power\'s WACC (12.86%) would NOT be suitable for appraising a new project, and the steps to calculate a project-specific discount rate.',
      answer:`• Unsuitable when: (1) the project has **different business risk** (e.g., diversifying into hotels), or (2) it causes a **material change in capital structure (gearing)**.
• Steps (CAPM proxy beta method):
  1. Find a listed proxy company in the new industry and obtain its equity beta.
  2. **Ungear** the proxy's equity beta to remove its financial risk (asset beta βa).
  3. **Regear** the asset beta using Ceylon Power's own target gearing to get project equity beta (βe).
  4. Compute project Ke via CAPM and combine with Kd in a project-specific WACC.`,
      why:`• Why we ungear and regear: Business risk depends on the industry (asset beta), while financial risk depends on gearing (equity beta).`
    }
  ]
}],

['M','Planning and variances',10,
`<p><strong>CleanChem (Pvt) Ltd</strong> blends two chemicals to produce 90 kg of standard output per batch: <strong>60 kg of X at Rs. 200/kg</strong> and <strong>40 kg of Y at Rs. 300/kg</strong> (total 100 kg input for 90 kg output; standard cost per 90 kg = Rs. 24,000, i.e. Rs. 266.67/kg output or Rs. 240/kg input). In March, CleanChem used <strong>6,800 kg of X at Rs. 210/kg</strong> and <strong>3,700 kg of Y at Rs. 290/kg</strong>, producing <strong>9,270 kg</strong> of output.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q04',
  title:'CleanChem (Pvt) Ltd — Material Price, Mix & Yield Variances',
  theoryKey:'Planning and variances',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the material price, mix, and yield variances for March.',
      answer:`1. Material Price Variance:
• X: (200 − 210) × 6,800 = **Rs. 68,000 Adverse**
• Y: (300 − 290) × 3,700 = **Rs. 37,000 Favourable**
• Total Price Variance = **Rs. 31,000 Adverse**

2. Material Mix Variance (Total actual input = 6,800 + 3,700 = 10,500 kg; standard mix 60:40 → X 6,300 kg, Y 4,200 kg):
• X: (6,300 − 6,800) × 200 = 500 × 200 = **Rs. 100,000 Adverse**
• Y: (4,200 − 3,700) × 300 = 500 × 300 = **Rs. 150,000 Favourable**
• Total Mix Variance = **Rs. 50,000 Favourable**

3. Material Yield Variance:
• Expected output from 10,500 kg input = 10,500 × (90/100) = 9,450 kg vs Actual = 9,270 kg (shortfall = 180 kg output, or 200 kg input equivalent).
• At standard cost per kg of output (24,000 / 90 = Rs. 266.67):
  (9,270 − 9,450) × (24,000/90) = −180 × 266.6667 = **Rs. 48,000 Adverse**
  (Check: (10,500 − 10,300) × Rs. 240/kg input = **Rs. 48,000 Adverse**).`,
      why:`• Why mix and yield must be read together: Using less of the expensive Y gave a Rs. 50,000 favourable mix variance, but damaged the chemical reaction and caused a Rs. 48,000 adverse yield variance—wiping out 96% of the saving!`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Evaluate</strong> the production manager\'s decision to substitute X for Y.',
      answer:`The net mix + yield effect is only +Rs. 2,000 F (50,000 F − 48,000 A), which is offset by the Rs. 31,000 A price variance. More importantly, altering the recipe reduced yield from 90% to 88.3%, risking **product quality failures** and customer complaints. Do NOT praise the manager on the mix variance in isolation.`,
      why:`• Key principle: Variances interact—always evaluate mix alongside yield and quality.`
    }
  ]
}],

['M','Strategic management accounting',10,
`<p><strong>Volta Smart Meters (Pvt) Ltd</strong> plans to launch a smart energy meter at a competitive market price of <strong>Rs. 9,000</strong> with a required profit margin of <strong>25% of selling price</strong>. Expected lifetime sales = <strong>40,000 units</strong>. Manufacturing cost/unit: materials Rs. 3,800, labour Rs. 900, overheads Rs. 1,100. Upfront design costs = Rs. 60m, launch marketing = Rs. 30m, end-of-life disposal = Rs. 10m. The production director argues design costs are already in the R&amp;D budget and should be ignored.</p>`,
`See structured parts (a)-(c).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q05',
  title:'Volta Smart Meters — Target Costing & Life Cycle Costing',
  theoryKey:'Strategic management accounting',
  parts:[
    {
      id:'(a)', marks:5,
      prompt:'<strong>Calculate</strong> the target cost, expected life cycle cost per unit, and the target cost gap.',
      answer:`• Target cost = Rs. 9,000 × (1 − 25%) = **Rs. 6,750 per unit**
• Manufacturing cost per unit = 3,800 + 900 + 1,100 = Rs. 5,800
• Non-manufacturing life-cycle costs = (60m + 30m + 10m) / 40,000 units = 100m / 40,000 = Rs. 2,500/unit
• Total expected life-cycle cost = 5,800 + 2,500 = **Rs. 8,300 per unit**
• **Target cost gap** = 8,300 − 6,750 = **Rs. 1,550 per unit** (cost must be reduced by Rs. 1,550/unit).`,
      why:`• Why we include design and disposal: Life-cycle costing captures ALL upstream (R&D, design) and downstream (marketing, disposal) costs over the product's life, not just factory manufacturing cost.`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Recommend</strong> three (03) ways Volta can close the Rs. 1,550 cost gap without reducing customer value.',
      answer:`1. **Value engineering / design simplification:** Reduce part count, use standard off-the-shelf microcontrollers, and design for faster assembly while protecting core meter accuracy.
2. **Supplier collaboration:** Negotiate bulk component contracts or localise casing manufacture to cut the Rs. 3,800 material cost.
3. **Process efficiency / higher volume:** Reduce assembly rework and amortise the Rs. 100m fixed life-cycle costs over higher lifetime volume.`,
      why:`• Key rule: Value engineering cuts non-value-adding cost while *protecting features customers are willing to pay for*.`
    },
    {
      id:'(c)', marks:2,
      prompt:'<strong>Comment</strong> on the production director\'s view that design costs should be ignored.',
      answer:`The director is **wrong**: ~80% of a product's lifetime manufacturing cost is locked in during the design stage, and before launch, design/development costs are relevant to evaluating overall lifetime profitability.`,
      why:`• Exam tip: Never ignore upstream R&D/design in life-cycle costing.`
    }
  ]
}],

['M','Strategic management accounting',10,
`<p><strong>Precision Plastics Ltd</strong> makes two products using a single bottleneck injection-moulding machine (available: <strong>2,400 minutes per week</strong>; factory operating costs excluding materials = <strong>Rs. 360,000 per week</strong>):</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>Product</th><th class="num">Selling price (Rs.)</th><th class="num">Material cost (Rs.)</th><th class="num">Bottleneck mins/unit</th><th class="num">Weekly demand</th></tr>
<tr><td>Alpha</td><td class="num">2,500</td><td class="num">1,000</td><td class="num">15</td><td class="num">100 units</td></tr>
<tr><td>Beta</td><td class="num">3,200</td><td class="num">1,400</td><td class="num">20</td><td class="num">80 units</td></tr>
</table></div>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q06',
  title:'Precision Plastics Ltd — Throughput Accounting & Theory of Constraints',
  theoryKey:'Strategic management accounting',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the Throughput Accounting (TA) ratio for each product and determine the optimal weekly production plan and profit.',
      answer:`1. Throughput per unit & per bottleneck minute:
• Alpha: Throughput = 2,500 − 1,000 = Rs. 1,500 → per min = 1,500 / 15 = **Rs. 100/min**
• Beta: Throughput = 3,200 − 1,400 = Rs. 1,800 → per min = 1,800 / 20 = **Rs. 90/min**

2. Factory cost per bottleneck minute = Rs. 360,000 / 2,400 mins = **Rs. 150/min**!
• TA Ratio (Alpha) = 100 / 150 = **0.67** (< 1!)
• TA Ratio (Beta) = 90 / 150 = **0.60** (< 1!)

3. Optimal Plan (rank by throughput/min: Alpha 1st, Beta 2nd):
• Make 100 Alpha: 100 × 15 = 1,500 mins → Throughput = 100 × 1,500 = Rs. 150,000
• Remaining time = 2,400 − 1,500 = 900 mins → Make 900 / 20 = **45 Beta** → Throughput = 45 × 1,800 = Rs. 81,000
• Total Weekly Throughput = 150,000 + 81,000 = Rs. 231,000
• Less Factory Operating Cost = Rs. 360,000 → **Weekly Loss = (Rs. 129,000)** (consistent with TA ratios < 1!).`,
      why:`• Why TA ratios < 1 immediately signal a loss: Every bottleneck minute earns Rs. 90–100 while costing Rs. 150 in factory operating expenses!`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Suggest</strong> three (03) actions under Goldratt\'s Theory of Constraints (TOC) to return the factory to profit.',
      answer:`1. **Elevate the bottleneck:** Add an extra shift, outsource non-critical moulding, or buy a second machine to expand capacity beyond 2,400 mins.
2. **Exploit the bottleneck:** Eliminate setup/changeover downtime and ensure zero defective moulding on the bottleneck machine.
3. **Increase price or cut material cost:** Raise Alpha/Beta prices or reduce Rs. 360,000 weekly operating expenses so TA ratio exceeds 1.0.`,
      why:`• TOC 5 focusing steps: Identify → Exploit → Subordinate → Elevate → Repeat.`
    }
  ]
}],

['M','Extra: CVP analysis',10,
`<p><strong>Ceylon Brews Ltd</strong> sells two coffee blends in a fixed sales mix of <strong>3 units of Classic</strong> to <strong>2 units of Gold</strong>. Annual fixed costs = <strong>Rs. 2,400,000</strong>.</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>Blend</th><th class="num">Selling price (Rs.)</th><th class="num">Variable cost (Rs.)</th><th class="num">Budgeted units</th></tr>
<tr><td>Classic</td><td class="num">1,000</td><td class="num">600</td><td class="num">6,000</td></tr>
<tr><td>Gold</td><td class="num">1,500</td><td class="num">900</td><td class="num">4,000</td></tr>
</table></div>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q07',
  title:'Ceylon Brews Ltd — Multi-Product CVP & Break-Even Analysis',
  theoryKey:'CVP analysis',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the weighted average C/S ratio, break-even sales revenue, break-even units of each blend, and margin of safety (%).',
      answer:`1. Contribution & Sales:
• Classic: Cont/unit = 400 × 6,000 = Rs. 2,400,000 | Sales = 6,000,000
• Gold: Cont/unit = 600 × 4,000 = Rs. 2,400,000 | Sales = 6,000,000
• Total Cont = Rs. 4,800,000 | Total Sales = Rs. 12,000,000

2. Weighted Average C/S Ratio = 4,800,000 / 12,000,000 = **40% (0.40)**

3. Break-Even Sales Revenue = Fixed Costs / WA C/S = 2,400,000 / 0.40 = **Rs. 6,000,000**
• Break-even units (50% of budgeted 10,000 units): **3,000 Classic** and **2,000 Gold**
  (Check via bundle of 3 Classic + 2 Gold: Bundle cont = 3×400 + 2×600 = 2,400 → 2,400,000/2,400 = 1,000 bundles = 3,000 Classic & 2,000 Gold!).

4. Margin of Safety = (12,000,000 − 6,000,000) / 12,000,000 = **50.0%**.`,
      why:`• Key assumption: Multi-product break-even assumes the 3:2 sales mix stays constant. Shifting towards Gold (higher C/S? Wait: Classic C/S = 400/1000 = 40%, Gold C/S = 600/1500 = 40%—both have 40% C/S!)`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>State</strong> three (03) key assumptions/limitations of CVP analysis.',
      answer:`1. Selling price and variable cost per unit remain constant across all output levels (no bulk discounts or overtime premiums).
2. Fixed costs remain constant within the relevant range.
3. Sales mix remains constant in multi-product firms, and all production is sold (no inventory changes).`,
      why:`• Exam tip: Always link CVP limits to real-world non-linearity.`
    }
  ]
}],

['M','Relevant costing',10,
`<p><strong>Kandy Metalworks (Pvt) Ltd</strong> is asked to quote for a special one-off order requiring:</p>
<ul>
<li><strong>500 kg of Steel X</strong> (in stock, original cost Rs. 400/kg; regularly used; current replacement cost Rs. 520/kg).</li>
<li><strong>200 kg of Alloy Y</strong> (in stock, original cost Rs. 600/kg; obsolete, no other use; scrap value Rs. 150/kg, otherwise costs Rs. 50/kg to dispose).</li>
<li><strong>100 skilled labour hours</strong> (paid Rs. 1,000/hr; currently at full capacity making Product Z which earns Rs. 600 contribution per skilled hour).</li>
<li><strong>Allocated fixed overheads</strong>: absorbed at Rs. 300 per labour hour; incremental supervision cost for the order = Rs. 15,000.</li>
</ul>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q08',
  title:'Kandy Metalworks — Relevant Costing & Minimum Quote',
  theoryKey:'Relevant costing',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the minimum relevant cost price to quote for the special order, explaining each item.',
      answer:`• **Steel X (regularly used):** Replacement cost = 500 × Rs. 520 = **Rs. 260,000** (original Rs. 400 is sunk; using stock forces replacement).
• **Alloy Y (obsolete, no other use):** Opportunity cost = lost scrap value = 200 × Rs. 150 = **Rs. 30,000** (higher than saving disposal cost; Rs. 600 original cost is sunk).
• **Skilled labour (full capacity):** Hourly wage + lost contribution = 100 × (1,000 + 600) = **Rs. 160,000** (or 100 × 1,600).
• **Allocated fixed overheads:** **Rs. 0** (sunk/committed; not incremental).
• **Incremental supervision:** **Rs. 15,000** (specific future cash outflow).

Minimum quote (break-even relevant cost) = 260,000 + 30,000 + 160,000 + 15,000 = **Rs. 465,000**.`,
      why:`• Golden rule of relevant costing: Only **future, incremental cash flows** (including opportunity costs) are relevant; historical costs and general absorbed overheads are ALWAYS irrelevant.`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Explain</strong> three (03) commercial factors to consider before quoting Rs. 465,000.',
      answer:`1. **Repeat business & pricing precedent:** Quoting at pure marginal/relevant cost may anchor the customer to low prices on future orders.
2. **Existing customer impact:** Diverting skilled labour from Product Z may delay regular customers and damage goodwill.
3. **Spare capacity vs long-run fixed cost recovery:** Relevant costing is for one-off short-term decisions; long-run pricing must cover fixed overheads and target profit.`,
      why:`• Exam tip: Relevant cost sets the *floor* price, not necessarily the *best* commercial price.`
    }
  ]
}],

['M','Extra: Business valuation and financing',10,
`<p><strong>Lanka MedTech (Pvt) Ltd</strong> is being valued for a potential acquisition. Financial data: Expected profit after tax = <strong>Rs. 80 million</strong>; Net assets at fair value = <strong>Rs. 420 million</strong>; Recent dividend = <strong>Rs. 30 million</strong> (expected growth <strong>5% p.a.</strong>); Cost of equity = <strong>15%</strong>; Comparable listed P/E multiple = <strong>9.0x</strong> (apply a 20% marketability discount for a private firm).</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q09',
  title:'Lanka MedTech — Multi-Method Business Valuation',
  theoryKey:'Business valuation and financing',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the equity value of Lanka MedTech using: (i) Net Assets, (ii) P/E Ratio (adjusted), and (iii) Dividend Valuation Model (DVM).',
      answer:`(i) Net Assets Basis (floor value): **Rs. 420.0 million**
(ii) P/E Ratio Basis:
• Adjusted P/E = 9.0 × (1 − 20%) = **7.2x**
• Value = Rs. 80m × 7.2 = **Rs. 576.0 million**
(iii) Dividend Valuation Model (DVM):
• Next year's dividend D₁ = 30m × 1.05 = Rs. 31.5m
• Value = D₁ / (Ke − g) = 31.5 / (0.15 − 0.05) = 31.5 / 0.10 = **Rs. 315.0 million**`,
      why:`• Why we adjust listed P/E down by 20%: Private shares lack liquidity/marketability compared to Colombo Stock Exchange listed peers.`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Recommend</strong> a negotiating range and explain the limitations of DVM for a private company.',
      answer:`• **Negotiating range:** Rs. 420m (net asset floor) to Rs. 576m (earnings-based ceiling, assuming synergy).
• **DVM limitations:** DVM assumes constant perpetual dividend growth (5%) and relies on past payout policy—private firms often retain cash rather than pay regular dividends, understating true value (Rs. 315m < net assets Rs. 420m!).`,
      why:`• Exam tip: Whenever DVM gives a value *below* Net Assets, immediately point out that low dividend payouts explain the gap.`
    }
  ]
}],

['M','Extra: Business valuation and financing',10,
`<p><strong>Serendib Textiles PLC</strong> has <strong>10 million shares</strong> trading at <strong>Rs. 50</strong> each. To fund expansion, it announces a <strong>1-for-4 rights issue at Rs. 40</strong> per share. An investor currently holds <strong>1,000 shares</strong>.</p>`,
`See structured parts (a)-(c).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q10',
  title:'Serendib Textiles PLC — Rights Issue, TERP & Shareholder Wealth',
  theoryKey:'Business valuation and financing',
  parts:[
    {
      id:'(a)', marks:4,
      prompt:'<strong>Calculate</strong> the funds raised, the Theoretical Ex-Rights Price (TERP), and the value of a right per new share.',
      answer:`• New shares issued = 10m / 4 = 2.5m shares → Funds raised = 2.5m × Rs. 40 = **Rs. 100 million**
• TERP = [(4 × 50) + (1 × 40)] / 5 = 240 / 5 = **Rs. 48.00 per share**
• Value of a right per new share = TERP − Issue price = 48 − 40 = **Rs. 8.00** (or Rs. 2.00 per existing share).`,
      why:`• Key principle: A rights issue is a mix of a full-price issue and a bonus element—TERP is simply the weighted average price.`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Show</strong> the impact on the investor\'s wealth (initial wealth = Rs. 50,000) if they: (i) take up rights, (ii) sell rights, or (iii) do nothing.',
      answer:`• (i) Take up 250 rights: Pay 250 × 40 = Rs. 10,000; hold 1,250 shares @ Rs. 48 = Rs. 60,000 → Net wealth = 60,000 − 10,000 = **Rs. 50,000** (unchanged).
• (ii) Sell 250 rights: Receive 250 × Rs. 8 = Rs. 2,000 cash; hold 1,000 shares @ Rs. 48 = Rs. 48,000 → Total wealth = **Rs. 50,000** (unchanged).
• (iii) Do nothing (ignore): Hold 1,000 shares @ Rs. 48 = **Rs. 48,000** → **Loses Rs. 2,000** of wealth!`,
      why:`• Why doing nothing destroys wealth: The share price still falls to Rs. 48 ex-rights, so the investor suffers dilution without compensation.`
    },
    {
      id:'(c)', marks:2,
      prompt:'<strong>State</strong> two (02) factors in choosing a rights issue over a bank loan.',
      answer:`1. **Gearing & financial risk:** Equity lowers gearing and avoids mandatory interest/repayment commitments.
2. **Tax & issue costs:** Debt interest is tax-deductible and cheaper to arrange, whereas rights issues have higher underwriting/admin costs.`,
      why:`• Exam tip: Link debt vs equity to pecking order theory and financial distress risk.`
    }
  ]
}],

['M','Extra: Dividend policy',10,
`<p><strong>Colombo Port Services PLC</strong> has Rs. 200 million in cash reserves and expects Rs. 150 million in earnings this year. Positive-NPV capital projects require <strong>Rs. 120 million</strong> (target capital structure: 60% equity, 40% debt). The board is debating paying a cash dividend vs a scrip (share) dividend vs a share buyback.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q11',
  title:'Colombo Port Services PLC — Residual Dividend Policy & Alternatives',
  theoryKey:'Dividend policy',
  parts:[
    {
      id:'(a)', marks:5,
      prompt:'<strong>Calculate</strong> the dividend payable under a strict residual dividend policy (maintaining 60:40 equity/debt financing) and explain the signalling risk.',
      answer:`• Equity portion required for Rs. 120m capex = 60% × 120m = **Rs. 72 million** (remaining Rs. 48m funded by debt).
• Residual dividend = Earnings (150m) − Equity needed (72m) = **Rs. 78 million** (payout ratio = 52%).
• **Signalling risk:** Under a strict residual policy, dividends fluctuate wildly when capex spikes or falls—investors may misinterpret a lower dividend as weak future earnings (**signalling effect**) and sell shares.`,
      why:`• Why companies smooth dividends: In practice, managers follow a *stable/progressive* dividend policy rather than pure residual payouts.`
    },
    {
      id:'(b)', marks:5,
      prompt:'<strong>Compare</strong> a scrip dividend and a share buyback as alternatives to a cash dividend.',
      answer:`• **Scrip dividend:** Offers new shares instead of cash; preserves Rs. 78m cash for the company and lets shareholders avoid transaction costs, though it dilutes EPS if projects don't grow earnings.
• **Share buyback:** Uses surplus cash (Rs. 200m) to repurchase shares, boosting EPS and signalling undervaluation without locking the company into a permanent higher regular dividend—preferred for one-off surplus cash.`,
      why:`• Key insight: Buybacks are ideal for distributing *surplus* cash without creating an expectation of permanently higher annual dividends.`
    }
  ]
}],

['M','Extra: Pricing and decisions',10,
`<p><strong>Ceylon Gadgets Ltd</strong> is launching a new smart speaker. Market research shows at price <strong>Rs. 10,000</strong> demand is <strong>1,000 units</strong>, and each <strong>Rs. 500</strong> price drop increases demand by <strong>250 units</strong>. Variable cost = <strong>Rs. 4,000</strong> per unit; fixed costs = <strong>Rs. 2,000,000</strong>.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q12',
  title:'Ceylon Gadgets Ltd — Profit-Maximising Price (MR = MC) & Strategies',
  theoryKey:'Pricing and decisions',
  parts:[
    {
      id:'(a)', marks:6,
      prompt:'<strong>Derive</strong> the demand equation and calculate the profit-maximising price, output, and maximum profit.',
      answer:`1. Demand Equation (P = a − bQ):
• Slope b = ΔP / ΔQ = 500 / 250 = **2**
• At P = 10,000, Q = 1,000 → 10,000 = a − 2(1,000) → a = **12,000**
• Demand: **P = 12,000 − 2Q** → Marginal Revenue: **MR = 12,000 − 4Q**

2. Profit Maximisation (MR = MC):
• 12,000 − 4Q = 4,000 → 4Q = 8,000 → **Q = 2,000 units**
• Optimal Price **P** = 12,000 − 2(2,000) = **Rs. 8,000**

3. Maximum Profit = 2,000 × (8,000 − 4,000) − 2,000,000 = 8,000,000 − 2,000,000 = **Rs. 6,000,000**.`,
      why:`• Shortcut: For a linear demand curve P = a − bQ, MR always has twice the slope: MR = a − 2bQ!`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Contrast</strong> market skimming and penetration pricing for the smart speaker launch.',
      answer:`• **Market skimming:** Set a high initial price (e.g., Rs. 10,000+) to capture early adopters when demand is price-inelastic and R&D costs are high, then lower prices later as competitors enter.
• **Penetration pricing:** Set a low initial price to capture rapid market share, achieve economies of scale, and deter competitors—suitable if switching costs or network effects are high.`,
      why:`• Exam tip: Link skimming to inelastic demand/short life cycles, and penetration to elastic demand/economies of scale.`
    }
  ]
}],

['M','Extra: Risk management',10,
`<p><strong>Serendib Manufacturing PLC</strong> plans to borrow <strong>Rs. 500 million</strong> for <strong>6 months</strong> starting in 3 months' time. Current 3-month market rate is 10%, and the treasurer fears rates may rise. A bank quotes a <strong>3v9 Forward Rate Agreement (FRA) at 10.50%</strong>. In 3 months' time, the reference rate turns out to be <strong>12.00%</strong>.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q13',
  title:'Serendib Manufacturing PLC — Interest Rate Risk & FRA Hedge',
  theoryKey:'Risk management',
  parts:[
    {
      id:'(a)', marks:6,
      prompt:'<strong>Calculate</strong> the FRA settlement amount and the effective net borrowing cost (and annualised rate) if the reference rate rises to 12.00%.',
      answer:`1. FRA Settlement (paid by bank to Serendib, since 12.00% > 10.50%):
• Rate difference = 12.00% − 10.50% = **1.50% p.a.** for 6 months (6/12)
• Unadjusted settlement = 500m × 1.50% × (6/12) = Rs. 3.75m
• Discounted to start of 6-month loan period (standard FRA convention at 12%):
  3.75m / [1 + 0.12 × (6/12)] = 3.75m / 1.06 = **Rs. 3,537,736** received at Month 3.

2. Effective Net Cost at Month 9:
• Loan interest paid at 12%: 500m × 12% × (6/12) = Rs. 30,000,000
• Less FRA gain + 6 months' interest saved (3,537,736 × 1.06) = Rs. 3,750,000
• Net interest cost = 30,000,000 − 3,750,000 = **Rs. 26,250,000** → Effective rate = **10.50% p.a.** (locked in!).`,
      why:`• Why FRAs lock in 10.50% regardless of whether rates rise or fall: It is a binding two-way contract—if rates fell to 9%, Serendib would pay the bank 1.50%.`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Compare</strong> an FRA with an Interest Rate Cap (Option) for Serendib.',
      answer:`• **FRA:** Zero upfront premium; locks in a fixed rate (10.50%)—eliminates downside risk AND upside benefit if rates fall.
• **Interest Rate Cap:** Requires an upfront **option premium**; sets a *maximum* borrowing rate while letting Serendib benefit if market rates fall below 10.50%.`,
      why:`• Key trade-off: Certainty at zero premium (FRA) vs asymmetric protection with upfront cost (Cap).`
    }
  ]
}],

['M','Working capital',10,
`<p><strong>Lanka Hardware PLC</strong> has annual credit sales of <strong>Rs. 720 million</strong>, receivables of <strong>Rs. 150 million</strong> (75 days on a 360-day year), and uses an overdraft costing <strong>14% p.a.</strong> To speed up collections, management evaluates: <strong>Option 1:</strong> Offer a <strong>2% early settlement discount</strong> for payment within 15 days (expected take-up: 40% of sales; remaining 60% pay in 60 days). <strong>Option 2:</strong> Use a <strong>non-recourse factor</strong> charging <strong>1.5% of sales</strong>, cutting receivable days to 45 and saving Rs. 4 million in admin costs.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q14',
  title:'Lanka Hardware PLC — Early Settlement Discount vs Factoring',
  theoryKey:'Working capital',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Evaluate</strong> the net annual financial benefit (or cost) of Option 1 and Option 2.',
      answer:`• **Option 1 (2% Early Settlement Discount):**
  - New avg receivable days = (0.40 × 15) + (0.60 × 60) = 6 + 36 = **42 days**
  - New receivables = 720m × (42/360) = Rs. 84m → Cash released = 150 − 84 = **Rs. 66m**
  - Overdraft interest saved = 66m × 14% = **+Rs. 9.24m**
  - Cost of discount = 720m × 40% × 2% = **−Rs. 5.76m**
  - **Net annual benefit (Option 1) = +Rs. 3.48 million**

• **Option 2 (Factoring):**
  - New receivables (45 days) = 720m × (45/360) = Rs. 90m → Cash released = 150 − 90 = **Rs. 60m**
  - Overdraft interest saved = 60m × 14% = +Rs. 8.40m
  - Admin savings = +Rs. 4.00m
  - Factor fee = 720m × 1.5% = **−Rs. 10.80m**
  - **Net annual benefit (Option 2) = +Rs. 1.60 million**`,
      why:`• Common mistake: Applying the 2% discount to 100% of sales instead of only the 40% who take it up!`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Advise</strong> management on which option to choose, including two non-financial considerations.',
      answer:`Recommend **Option 1** financially (saves Rs. 1.88m/year more than factoring). Non-financial factors: (1) Risk that 60-day customers still take the 2% discount late ("discount abuse"); (2) Factoring may signal cash-flow distress to customers and harm relationships.`,
      why:`• Exam tip: Always check whether the factor is *non-recourse* (bad debt protection) vs *with recourse*.`
    }
  ]
}],

['M','Data and digital',10,
`<p><strong>Serendib Retail Group</strong> operates 80 supermarkets across Sri Lanka and plans to upgrade from disconnected regional spreadsheets to a cloud <strong>ERP system</strong> with <strong>Big Data predictive analytics</strong> and <strong>Power BI dashboards</strong> to improve demand forecasting, pricing, and variance control.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'AMAF Q15',
  title:'Serendib Retail Group — Big Data, ERP & Data Governance',
  theoryKey:'Data and digital',
  parts:[
    {
      id:'(a)', marks:6,
      prompt:'<strong>Explain</strong> how the 4 Vs of Big Data and predictive analytics can improve Serendib\'s management accounting decisions.',
      answer:`• **Volume & Velocity:** Real-time POS checkout data across 80 stores replaces delayed weekly spreadsheets, enabling daily stock replenishment and flash margin reports.
• **Variety:** Combines structured sales/cost data with unstructured data (weather forecasts, holiday calendars, social sentiment) to forecast perishable demand accurately.
• **Veracity:** Cleaning duplicate/missing SKU entries ensures variance and profitability dashboards are trustworthy.
• **Predictive analytics:** Shifts management accounting from *descriptive* ("what happened last month?") to *predictive/prescriptive* (forecasting stock-outs, dynamic markdowns before expiry, and automated exception-based variance alerts).`,
      why:`• Why "Veracity" matters most in finance: Garbage-in, garbage-out—predictive models fail if underlying master data is inaccurate.`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Discuss</strong> two (02) data governance and cybersecurity risks Serendib must manage during the ERP rollout.',
      answer:`1. **Data privacy & cybersecurity:** Centralising customer loyalty and supplier pricing data increases breach/ransomware exposure, requiring role-based access controls (RBAC), encryption, and PDPA compliance.
2. **Data ownership & change management:** Without clear data stewardship and staff training, store managers may bypass the ERP with shadow spreadsheets, reintroducing data silos.`,
      why:`• Exam tip: Always pair digital opportunities with governance, security, and human adoption risks.`
    }
  ]
}]
);
