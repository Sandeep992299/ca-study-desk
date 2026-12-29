// CL-25-2 Advanced Management Accounting & Finance — December 2026 Past Paper
W.push(
['M','Strategic management accounting',10,
`<p><strong>EcoTech Systems (Pvt) Ltd (ETS)</strong> is a manufacturing company that recently commenced production of a specialised control unit used in commercial solar installations. The control unit is manufactured through two consecutive processes, namely assembly and testing. The assembly process involves a substantial number of manual operations with the use of skilled labour.</p>
<p>The first control unit produced required <strong>40 direct labour hours</strong>. Based on experience with similar products, it is estimated that a <strong>75% cumulative average learning curve</strong> will apply during the initial production period. Direct labour is paid at <strong>Rs. 1,200 per hour</strong>.</p>
<p>The company has already planned production of the first 8 units and has now received an additional order that will increase cumulative production to <strong>16 units</strong>. During a review of the assembly process, management noted the following:</p>
<ul>
<li>Technicians spend time searching for components and testing equipment.</li>
<li>Partially completed units frequently wait between assembly and testing.</li>
<li>Faulty wiring is sometimes identified only after the entire unit has been assembled, resulting in rework and additional labour.</li>
<li>Components are issued to the production area in large batches, even when they are not immediately required, resulting in unnecessary work-in-progress and storage.</li>
</ul>
<p>Management is considering applying continuous improvement and waste reduction principles to improve productivity, reduce costs, and shorten production lead times.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'December 2026', section:'Section A', qno:'Question 01',
  title:'EcoTech Systems (Pvt) Ltd (ETS) — Learning Curve & Lean',
  theoryKey:'Learning curve',
  parts:[
    {
      id:'(a)', marks:5,
      prompt:'<strong>Calculate</strong> the required labour hours and direct labour cost of producing units 9 – 16.',
      answer:`1. Learning curve index (b):
b = ln(0.75) / ln(2) = -0.28768 / 0.69315 = -0.41504

2. Cumulative average & total hours (using doubling method since 8 and 16 are exact powers of 2):
• 1 unit:  Avg = 40.00 hrs → Total = 40.00 hrs
• 2 units: Avg = 40 × 0.75 = 30.00 hrs → Total = 60.00 hrs
• 4 units: Avg = 30 × 0.75 = 22.50 hrs → Total = 90.00 hrs
• 8 units: Avg = 22.50 × 0.75 = 16.875 hrs → Total = 8 × 16.875 = 135.00 hrs
• 16 units: Avg = 16.875 × 0.75 = 12.65625 hrs → Total = 16 × 12.65625 = 202.50 hrs

(Check by formula: Y₁₆ = 40 × 16^(-0.41504) = 12.65625 hrs; Total = 202.50 hrs)

3. Incremental hours for units 9 – 16:
202.50 − 135.00 = 67.50 direct labour hours

4. Direct labour cost for units 9 – 16:
67.50 hours × Rs. 1,200/hour = Rs. 81,000`,
      why:`• Why we use the cumulative average model: Under Wright's 75% learning curve, every time cumulative output doubles, the cumulative average time per unit drops to 75% of the previous average. Because 8 and 16 are exact doublings, you can multiply by 0.75 repeatedly without needing logarithms—though checking with Y = a·X^b confirms it.
• Common mistake: Students often multiply 12.65625 hrs by 8 units instead of subtracting Total(8) from Total(16). Remember 12.65625 is the cumulative average across ALL 16 units, not the marginal time for units 9–16!`
    },
    {
      id:'(b)', marks:5,
      prompt:'Based on the operational problems identified in the scenario above, <strong>analyse</strong> how ETS could reduce waste and improve the efficiency of its assembly process.',
      answer:`Linking each operational problem to Lean / waste reduction (TIMWOODS) & Kaizen principles:

1. Searching for components & testing equipment (Motion / Waiting waste):
• Apply 5S workplace organisation (Sort, Set in order, Shine, Standardise, Sustain) with shadow boards and point-of-use kitting so tools and components are at arm's reach.

2. Partially completed units waiting between assembly and testing (Waiting / Inventory waste):
• Reorganise into cellular manufacturing (U-shaped cell) combining assembly and testing with one-piece flow and line balancing so units move immediately to testing without queuing.

3. Faulty wiring found only after full assembly (Defects waste):
• Introduce Poka-Yoke (mistake-proofing) connectors/jigs, in-process quality checks (Jidoka / source inspection) at each sub-assembly stage, and standard operating procedures (SOPs) to stop defects before they travel downstream.

4. Large batch component issues (Excess Inventory / Overproduction waste):
• Switch from push-batch issuing to a Just-in-Time (JIT) / Kanban pull system, issuing smaller kits only when assembly triggers demand, freeing floor space and reducing WIP holding costs.`,
      why:`• Why we link to the scenario: In CA Sri Lanka Section A questions, generic textbook lists of "7 wastes" score poorly. Every mark comes from mapping each bullet point in the scenario to a specific waste and a concrete Lean/Kaizen fix.`
    }
  ]
}],

['M','Budgeting',10,
`<p><strong>Pacific Seafood (Pvt) Ltd (PSL)</strong> currently prepares an annual traditional budget for its seafood processing operations using the previous year's results adjusted for expected changes in volume and costs. The approved budget is used to evaluate departmental performance throughout the year.</p>
<p>For next year, PSL budgeted to process and export <strong>3,600 tonnes</strong> of seafood. Budgeted variable processing cost is <strong>Rs. 1 million per tonne</strong>, and annual fixed processing costs are <strong>Rs. 720 million</strong>. Due to higher export orders, expected production and exports have increased to <strong>4,500 tonnes</strong>, yet the original static budget remains the basis for evaluating the production department.</p>
<p>Management is considering whether to adopt <strong>Better Budgeting</strong> (e.g., rolling budgets, more frequent forecasting) or move towards <strong>Beyond Budgeting</strong> (greater management autonomy, continuous forecasting, relative performance evaluation).</p>`,
`See structured parts (a)-(c).`,
{
  paper:'December 2026', section:'Section A', qno:'Question 02',
  title:'Pacific Seafood (Pvt) Ltd (PSL) — Flexible, Better & Beyond Budgeting',
  theoryKey:'Budgeting',
  parts:[
    {
      id:'(a)', marks:2,
      prompt:'<strong>Calculate</strong> the increase in total processing cost under a flexible budget for the revised production level of 4,500 tonnes.',
      answer:`• Original budgeted cost (3,600 tonnes):
  Variable cost: 3,600 × Rs. 1m = Rs. 3,600m
  Fixed cost: Rs. 720m
  Total original budget = Rs. 4,320 million

• Flexed budget cost (4,500 tonnes):
  Variable cost: 4,500 × Rs. 1m = Rs. 4,500m
  Fixed cost: Rs. 720m (unchanged within relevant range)
  Total flexed budget = Rs. 5,220 million

• Increase in total processing cost:
  Rs. 5,220m − Rs. 4,320m = Rs. 900 million
  (Shortcut: (4,500 − 3,600) tonnes × Rs. 1m/tonne = Rs. 900 million)`,
      why:`• Why we flex the budget: Comparing actual costs at 4,500 tonnes against a static budget for 3,600 tonnes wrongly flags a Rs. 900m "adverse variance" that is purely due to higher volume, not inefficiency.
• Common mistake: Flexing fixed costs! Fixed costs (Rs. 720m) stay constant across the relevant activity range.`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Compare</strong> traditional budgeting, Better Budgeting and Beyond Budgeting approaches, considering their suitability for addressing the company\'s current budgeting problems.',
      answer:`• Traditional (Incremental) Budgeting:
  Prepares a fixed annual budget from prior-year actuals + adjustments. Unsuitable for PSL because export demand is volatile (3,600 → 4,500 tonnes), causing unfair static variance evaluations and rigid resource allocation.

• Better Budgeting (e.g., Rolling Budgets / Zero-Based / Activity-Based):
  Retains budgets as a control framework but updates them regularly (e.g., quarterly rolling 12-month forecasts). Very suitable for PSL as a practical step: it keeps cost discipline while updating volume targets to 4,500 tonnes so performance appraisal stays fair.

• Beyond Budgeting:
  Eliminates fixed annual budgets/contracts altogether, replacing them with rolling forecasts, decentralised autonomy, and relative KPIs (e.g., cost per tonne vs peers/prior trends). Useful in fast-changing export markets, but requires mature IT/data systems and a high-trust culture that PSL may not yet have.`,
      why:`• Why compare suitability: The exam tests whether you can advise a real company—Better Budgeting is evolutionary (fixes PSL's stale-target issue quickly), whereas Beyond Budgeting is revolutionary (cultural & structural shift).`
    },
    {
      id:'(c)', marks:4,
      prompt:'<strong>Examine</strong> three (03) potential benefits and one (01) limitation of adopting Beyond Budgeting for the company, considering flexibility, management control, and performance evaluation.',
      answer:`Three benefits:
1. Flexibility & responsiveness: Continuous rolling forecasts allow PSL to adjust processing capacity, labour, and cold-storage procurement immediately when export orders surge from 3,600 to 4,500 tonnes.
2. Fairer performance evaluation: Evaluating managers on relative KPIs (e.g., processing cost per tonne, yield %, on-time export %) rather than fixed-budget variances avoids penalising managers for higher volume.
3. Reduced gaming & dysfunctional behaviour: Removing fixed annual budget targets eliminates budget slack, end-of-year spending sprees, and short-termism, encouraging empowered local decisions.

One limitation:
• Loss of formal cost control / coordination risk: Without an approved annual expenditure ceiling, decentralised managers may overspend or make uncoordinated commitments, and senior management may struggle to maintain group-wide cash/profit predictability in a volatile export industry.`,
      why:`• Exam tip: Notice the question explicitly asks for "three (03) potential benefits and one (01) limitation" across flexibility, control, and evaluation. Stick strictly to the requested counts—extra limitations won't earn extra marks.`
    }
  ]
}],

['M','Environmental management accounting',10,
`<p><strong>GreenPack (Pvt) Ltd (GreenPack)</strong> manufactures plastic food containers using two production lines, Line A and Line B. Management noted:</p>
<ul>
<li>Line B consumes considerably more electricity per tonne of output than Line A.</li>
<li>Total water consumption increased by 20% during the year, although production volume remained relatively stable.</li>
<li>A significant quantity of plastic is generated as offcuts during production and sold to a recycler at a relatively low price.</li>
<li>Electricity, water, and waste disposal costs are currently buried within general production overheads, and management does not routinely link these costs to quantities of resources consumed or waste generated.</li>
</ul>`,
`See structured parts (a)-(b).`,
{
  paper:'December 2026', section:'Section A', qno:'Question 03',
  title:'GreenPack (Pvt) Ltd — Environmental Management Accounting (EMA)',
  theoryKey:'Environmental management accounting',
  parts:[
    {
      id:'(a)', marks:6,
      prompt:'<strong>Explain</strong> how physical and monetary information could be used by GreenPack to investigate the electricity, water, and plastic waste issues noted above.',
      answer:`EMA combines Physical EMA (PEMA: kWh, litres, kg) and Monetary EMA (MEMA: Rs. costs & revenues) instead of hiding them in general overheads:

1. Electricity (Line A vs Line B):
• Physical: Sub-meter kWh per tonne on Line A vs Line B to pinpoint whether Line B's higher usage stems from older motors, poor maintenance, or idle running.
• Monetary: Multiply kWh difference by tariff (including peak-hour surcharges) to quantify the Rs. cost penalty of running Line B and justify machine overhaul or scheduling changes.

2. Water (+20% with stable output):
• Physical: Track litres consumed per batch/shift and compare against standard usage to detect leaks, faulty valves, or excessive cleaning cycles.
• Monetary: Separate water supply and effluent treatment charges from general overheads to show the Rs. loss from the 20% surge and set departmental water budgets.

3. Plastic offcuts:
• Physical: Measure input resin kg vs finished container kg vs offcut kg (material balance / yield %).
• Monetary: Quantify both the lost raw-material cost and waste-handling costs vs low scrap proceeds, highlighting the true financial incentive to redesign moulds or regrind offcuts internally.`,
      why:`• Why we separate PEMA and MEMA: When environmental costs sit in general production overheads, managers treat them as "free" or fixed. Linking physical quantities (kWh, m³, kg) to Rs. cost makes inefficiency visible and actionable.`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Explain</strong> how GreenPack could analyse the flow of plastic through its production process to determine the full cost of the plastic offcuts, rather than considering only their disposal cost or scrap proceeds.',
      answer:`GreenPack should apply <strong>Material Flow Cost Accounting (MFCA)</strong>:
1. Map quantity centres: Track plastic mass (kg) entering each stage (extrusion, thermoforming, trimming) and split outputs into "positive product" (good containers) and "negative product" (offcuts/scrap).
2. Allocate material costs: Assign the original resin purchase cost directly to the offcut weight (e.g., if 15% of input resin becomes offcuts, 15% of resin cost belongs to waste).
3. Allocate system & energy costs: Apportion conversion costs (labour, machine depreciation, electricity, water) between good output and offcuts based on weight or machine time—because energy and machine time were spent processing plastic that became scrap.
4. Net off scrap proceeds: Deduct the low recycler proceeds (net of handling/transport) from the full accumulated cost. This reveals the true hidden loss—which is far larger than disposal cost alone.`,
      why:`• Common mistake: Managers only look at "disposal cost − scrap proceeds" and think offcuts are minor or even profitable! MFCA proves that the biggest cost of waste is the wasted raw material and conversion cost already embedded in it.`
    }
  ]
}],

['M','Planning and variances',10,
`<p><strong>QualityWear (Pvt) Ltd (QWL)</strong> manufactures standard gloves (SG) and premium gloves (PG). Resource requirements per pair: SG needs 0.40 kg material and 0.20 direct skilled labour hours; PG needs 0.60 kg material and 0.30 direct skilled labour hours. Material costs <strong>Rs. 500/kg</strong> and skilled labour costs <strong>Rs. 1,000/hour</strong>.</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>For the year</th><th class="num">Standard gloves (SG)</th><th class="num">Premium gloves (PG)</th></tr>
<tr><td>Original budgeted sales volume (pairs)</td><td class="num">6,000</td><td class="num">4,000</td></tr>
<tr><td>Selling price per pair (Rs.)</td><td class="num">1,200</td><td class="num">1,800</td></tr>
<tr><td>Variable selling and other costs per pair (Rs.)</td><td class="num">300</td><td class="num">400</td></tr>
</table></div>
<p>Due to increased demand for PG, management now expects sales of <strong>3,000 pairs of SG</strong> and <strong>6,000 pairs of PG</strong>. The production manager also proposed using a higher proportion of less-skilled labour in manufacturing SG to reduce labour costs, while the quality manager warns this may increase defects, rework, and customer returns.</p>`,
`See structured parts (a)-(c).`,
{
  paper:'December 2026', section:'Section A', qno:'Question 04',
  title:'QualityWear (Pvt) Ltd (QWL) — Sales Mix, Labour Mix & Quality',
  theoryKey:'Planning and variances',
  parts:[
    {
      id:'(a)', marks:4,
      prompt:'<strong>Calculate</strong> the change in total contribution arising from the revised sales mix.',
      answer:`1. Contribution per pair:
• SG:
  Selling price: Rs. 1,200
  Less Material (0.40 kg × 500): Rs. 200
  Less Skilled labour (0.20 hr × 1,000): Rs. 200
  Less Variable selling & other: Rs. 300
  Contribution per pair (SG) = Rs. 500

• PG:
  Selling price: Rs. 1,800
  Less Material (0.60 kg × 500): Rs. 300
  Less Skilled labour (0.30 hr × 1,000): Rs. 300
  Less Variable selling & other: Rs. 400
  Contribution per pair (PG) = Rs. 800

2. Total contribution:
• Original mix (6,000 SG; 4,000 PG):
  (6,000 × 500) + (4,000 × 800) = 3,000,000 + 3,200,000 = Rs. 6,200,000
• Revised mix (3,000 SG; 6,000 PG):
  (3,000 × 500) + (6,000 × 800) = 1,500,000 + 4,800,000 = Rs. 6,300,000

3. Change in total contribution:
  Rs. 6,300,000 − Rs. 6,200,000 = +Rs. 100,000 (increase)`,
      why:`• Note: Total volume fell from 10,000 pairs to 9,000 pairs, yet total contribution STILL increased by Rs. 100,000 because the mix shifted towards PG (which earns Rs. 800/pair vs Rs. 500/pair).
• Common mistake: Forgetting to deduct variable selling & other costs (Rs. 300 / Rs. 400) when computing contribution.`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Examine</strong> the factors that management should consider when changing the sales mix and labour mix, including the effects on cost, product quality, and performance measurement.',
      answer:`• Cost trade-off (Labour rate vs efficiency/rework): Less-skilled labour lowers the hourly rate (favourable labour rate/mix variance), but slower working and higher defects/rework can cause adverse labour efficiency, material usage, and warranty/return costs—potentially wiping out the wage saving.
• Product quality & brand risk: Higher defect rates in SG can trigger customer returns and damage QWL's industrial safety reputation, hurting PG demand as well.
• Performance measurement & controllability: Variances must be evaluated together (rate/mix alongside efficiency, yield, and quality KPIs) so production managers are not rewarded for cheap labour that creates downstream quality failures.`,
      why:`• Why we evaluate variances together: A favourable labour mix/rate variance often causes an adverse efficiency or material usage variance—evaluating them in isolation encourages dysfunctional cost-cutting.`
    },
    {
      id:'(c)', marks:3,
      prompt:'<strong>Explain</strong> the potential effects of the revision of the sales mix on the company\'s profitability and inventory management.',
      answer:`• Profitability: Shifting towards higher-margin PG (+Rs. 300 extra contribution per pair) lifts total contribution by Rs. 100,000 despite lower total units, improving gross margin—provided fixed overheads and skilled labour capacity (note: skilled labour hours needed rise from 2,400 to 2,400 hrs: 6,000×0.2+4,000×0.3 = 2,400 vs 3,000×0.2+6,000×0.3 = 2,400) remain sufficient.
• Inventory management: Total material required rises from 4,800 kg (6,000×0.4 + 4,000×0.6) to 4,800 kg (3,000×0.4 + 6,000×0.6), but holding higher-value PG finished goods ties up more working capital and increases obsolescence risk if SG stock is slow-moving.`,
      why:`• Exam tip: Checking the resource totals (2,400 skilled hours and 4,800 kg material in both mixes!) is a great insight that earns full analytical marks.`
    }
  ]
}],

['M','Investment and valuation',10,
`<p><strong>Alpha Manufacturing (Pvt) Ltd (AML)</strong> is considering two mutually exclusive projects, Project A and Project B, each requiring an initial investment of <strong>Rs. 20 million</strong>, a 5-year useful life, and no residual value. Straight-line depreciation is used. Company policy requires an <strong>ARR of at least 20%</strong>. Management is concerned about investment risk and values fast capital recovery.</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>Year</th><th class="num">Project A (Rs. million)</th><th class="num">Project B (Rs. million)</th></tr>
<tr><td>1</td><td class="num">8</td><td class="num">4</td></tr>
<tr><td>2</td><td class="num">7</td><td class="num">5</td></tr>
<tr><td>3</td><td class="num">5</td><td class="num">6</td></tr>
<tr><td>4</td><td class="num">4</td><td class="num">7</td></tr>
<tr><td>5</td><td class="num">3</td><td class="num">8</td></tr>
</table></div>`,
`See structured parts (a)-(b).`,
{
  paper:'December 2026', section:'Section A', qno:'Question 05',
  title:'Alpha Manufacturing (Pvt) Ltd (AML) — Payback & ARR',
  theoryKey:'Investment and valuation',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Determine</strong> the financial viability of each project based on: (i) Payback period method, and (ii) Accounting rate of return (ARR) based on average annual accounting profit as a percentage of the initial investment.',
      answer:`(i) Payback Period (Initial investment = Rs. 20m):
• Project A cumulative inflows:
  Y1: 8m | Y2: 15m | Y3: 20m → Payback = 3.0 years
• Project B cumulative inflows:
  Y1: 4m | Y2: 9m | Y3: 15m | Y4: 22m
  Payback = 3 + (20 − 15) / 7 = 3.71 years (3 years 8.6 months)
→ Under Payback, Project A is preferred as it recovers Rs. 20m faster (lower early-year risk).

(ii) Accounting Rate of Return (ARR):
• Annual depreciation = Rs. 20m / 5 years = Rs. 4m/year (total depreciation = Rs. 20m).
• Project A:
  Total cash inflows = 8+7+5+4+3 = Rs. 27m
  Total accounting profit = 27 − 20 = Rs. 7m → Avg annual profit = 7 / 5 = Rs. 1.4m
  ARR = (1.4 / 20) × 100% = 7.0%
• Project B:
  Total cash inflows = 4+5+6+7+8 = Rs. 30m
  Total accounting profit = 30 − 20 = Rs. 10m → Avg annual profit = 10 / 5 = Rs. 2.0m
  ARR = (2.0 / 20) × 100% = 10.0%
→ Viability conclusion: Neither project meets AML's minimum ARR hurdle of 20% (7% and 10% < 20%), so both are financially unviable under company policy.`,
      why:`• Why we check both criteria: Notice how Payback prefers Project A (3.0 yrs vs 3.71 yrs), while ARR prefers Project B (10% vs 7%)—yet BOTH fail the 20% ARR hurdle!
• Common mistake: Using cash inflows directly as accounting profit without subtracting depreciation (Rs. 4m/yr), or dividing by average investment (10m) when the question explicitly specifies "percentage of the initial investment" (20m).`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Explain</strong> three (03) limitations of using non-discounted cash flow (DCF) techniques compared to DCF techniques.',
      answer:`1. Ignores the time value of money: Non-DCF methods (Payback, ARR) treat Rs. 1 received in Year 5 as equal to Rs. 1 received in Year 1, whereas DCF (NPV/IRR) discounts future cash flows at the cost of capital.
2. Ignores cash flows after payback / project life timing: Payback ignores all cash flows after the recovery date (e.g., Year 4–5 inflows of Project B), while ARR ignores the timing of profits and relies on accounting profits rather than cash flows.
3. No direct link to shareholder wealth maximisation: Neither Payback nor ARR measures the absolute net value added above the company's cost of capital (unlike positive NPV).`,
      why:`• Why DCF (NPV) is superior: Especially when comparing mutually exclusive projects with opposite cash-flow profiles (A front-loaded vs B back-loaded), only NPV accurately measures which project creates more wealth today.`
    }
  ]
}],

['M','Balanced scorecard and benchmarking',25,
`<p><strong>Oceanic Consumer Products (Pvt) Ltd (OCPL)</strong> operates three autonomous divisions: Food Products (FP), Personal Care (PC), and Household Products (HP). Senior divisional managers receive annual bonuses based mainly on achieving internally determined operating profit targets.</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>Performance measure (FP Division)</th><th class="num">Achievement</th><th class="num">Internal target</th><th class="num">Industry average</th><th class="num">Leading competitor</th></tr>
<tr><td>Operating profit margin</td><td class="num">14%</td><td class="num">12%</td><td class="num">13%</td><td class="num">16%</td></tr>
<tr><td>Market share</td><td class="num">18%</td><td class="num">20%</td><td class="num">19%</td><td class="num">24%</td></tr>
<tr><td>Customer satisfaction score</td><td class="num">78</td><td class="num">80</td><td class="num">82</td><td class="num">90</td></tr>
<tr><td>Production defect rate</td><td class="num">3.5%</td><td class="num">4.0%</td><td class="num">3.0%</td><td class="num">1.5%</td></tr>
<tr><td>Average production lead time</td><td class="num">12 days</td><td class="num">10 days</td><td class="num">11 days</td><td class="num">8 days</td></tr>
</table></div>
<p>The CEO is concerned that the profit-focused evaluation system encourages short-termism and dysfunctional behaviour, and has asked the finance manager to review benchmarking and recommend improvements to the incentive system.</p>`,
`See structured parts (a)-(d).`,
{
  paper:'December 2026', section:'Section B', qno:'Question 06',
  title:'Oceanic Consumer Products (Pvt) Ltd (OCPL) — Divisional Performance & Benchmarking',
  theoryKey:'Balanced scorecard and benchmarking',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Examine</strong> the performance of the FP division under each of the performance indicators provided above, with a particular focus on how an emphasis on profitability may encourage dysfunctional behaviour by divisional managers.',
      answer:`1. Indicator-by-indicator evaluation:
• Operating profit margin (14%): Exceeds internal target (12%) and industry average (13%), though still below leading competitor (16%). Managers appear successful on the bonus metric.
• Market share (18%): Below internal target (20%), industry average (19%), and well behind leader (24%).
• Customer satisfaction (78): Below target (80), industry (82), and leader (90).
• Production defect rate (3.5%): Better than lax internal target (4.0%), but worse than industry average (3.0%) and over double the leader's rate (1.5%).
• Average production lead time (12 days): Worse than target (10 days), industry (11 days), and 50% slower than the leader (8 days).

2. Dysfunctional behaviour from profit-only bonuses:
• Cutting discretionary expenditure (quality control, preventative maintenance, staff training, marketing/promotions) to boost short-term operating profit.
• Setting easy internal targets ("budget slack", e.g., 4% defect target when industry is 3%).

3. Evidence that dysfunctional behaviour IS occurring:
• Yes: FP beat its profit margin target (14% vs 12%) while simultaneously missing market share, customer satisfaction, and lead time targets, and having worse quality (3.5%) than the industry (3.0%). This pattern strongly suggests short-term cost-cutting or under-investment in quality and delivery to maximise annual profit bonuses.`,
      why:`• Why this is a classic Section B question: You must connect the numbers in the table to human behaviour. Beating profit while losing market share and customer satisfaction is the textbook signature of short-termism.`
    },
    {
      id:'(b)', marks:7,
      prompt:'<strong>Analyse</strong> the applicability of two (02) different types of benchmarking to the FP division (include 1 benefit, 1 limitation, applicability, and how it supports improvement).',
      answer:`1. Competitive Benchmarking (comparing FP against direct competitors/leader):
• Applicability: Directly applicable using the table's "Industry average" and "Leading competitor" data (e.g., 1.5% defects, 8-day lead time, 90 satisfaction).
• Benefit: Reveals true market gaps and prevents complacency from beating soft internal targets.
• Limitation: Competitors rarely share detailed internal process data, so FP sees *what* the gap is without seeing *how* the leader achieves 8-day lead times.
• Decision support: Sets realistic external stretch targets and highlights priority areas (quality & lead time).

2. Internal Benchmarking (comparing FP with PC and HP divisions within OCPL):
• Applicability: Highly applicable because OCPL has three manufacturing divisions (FP, PC, HP) with shared group systems.
• Benefit: Low cost, fast access to detailed operational data, and easy transfer of best practices (e.g., scheduling or quality control).
• Limitation: May reinforce inward-looking habits if all divisions lag the industry leader; differences in food vs personal care processes may limit direct comparability.
• Decision support: Identifies internal best-in-class processes to standardise across the group.`,
      why:`• Exam tip: You could also use Functional/Best-in-Class benchmarking (e.g., logistics lead times against top FMCG firms), as long as you clearly cover: applicability + 1 benefit + 1 limitation + decision support for each.`
    },
    {
      id:'(c)', marks:5,
      prompt:'<strong>Examine</strong> how benchmarking information can assist OCPL in analysing competitor performance and supporting management decision making.',
      answer:`• Reality check on internal targets: Exposes where internal budgets are too easy (4% defect target vs 1.5% leader).
• Diagnosing competitive advantage: Shows *why* the leader earns a 16% margin while holding 24% market share—superior quality (1.5% defects) and speed (8-day lead time) drive higher customer satisfaction (90) and volume.
• Resource allocation & capex decisions: Guides board investment towards bottleneck reduction, automation, and quality systems in FP rather than rewarding apparent profit success.
• Strategic pricing & positioning: Helps OCPL decide whether to compete on reliability/quality or cost.`,
      why:`• Why we use external benchmarks: Internal targets only measure whether you met your own expectations; competitor benchmarks measure whether you are winning or losing in the market.`
    },
    {
      id:'(d)', marks:6,
      prompt:'<strong>Discuss</strong> how OCPL could improve its divisional performance evaluation and incentive system to encourage goal congruence, longer-term performance, and continuous improvement.',
      answer:`• Balanced Scorecard (multi-dimensional KPIs): Link bonuses to a weighted scorecard covering Financial (OPM, EVA/RI), Customer (market share, satisfaction), Internal Process (defect rate, lead time), and Learning & Growth (training, continuous improvement).
• External / relative targets: Replace purely negotiated internal budgets with external benchmarks or year-on-year improvement targets to eliminate budget slack.
• Deferred / long-term incentives: Defer a portion of bonuses (e.g., 3-year rolling payouts or share-based awards) so managers bear the long-term consequences of cutting quality or maintenance.
• Controllability & clawbacks: Evaluate managers only on controllable items and include quality/compliance gateways (e.g., no bonus unless customer satisfaction and defect thresholds are met).`,
      why:`• Why this aligns goals: When bonuses require both profit AND customer/process health—and part of the bonus is deferred—short-term manipulation no longer pays.`
    }
  ]
}],

['M','Working capital',25,
`<p><strong>Serendib Healthcare Supplies (Pvt) Ltd (SHS)</strong> distributes medical products (Categories A, B, and C) to hospitals and laboratories. Information for 2025 (use a <strong>360-day year</strong> with equal quarters):</p>
<ul>
<li>Annual credit sales: <strong>Rs. 360 million</strong>; Gross profit margin: <strong>40%</strong>; Credit purchases: <strong>Rs. 180 million</strong>.</li>
<li>Opening inventory: <strong>Rs. 12m</strong>; Closing inventory: <strong>Rs. 24m</strong>; Average receivables: <strong>Rs. 50m</strong>; Average payables: <strong>Rs. 20m</strong>.</li>
<li>Quarterly inventory averages (from daily balances): <strong>Q1: 15m, Q2: 27m, Q3: 36m, Q4: 18m</strong>.</li>
<li>Total cost of sales is distributed across A, B, C in ratio <strong>12 : 5 : 1</strong>. Annual average inventory: <strong>A = Rs. 8m, B = Rs. 10m, C = Rs. 6m</strong>.</li>
<li><strong>Product A:</strong> Stable demand, reliable local supply (3-day lead time), frequent small deliveries. Competitor (comparable to A) reports turnover 15x and holding days 24 days.</li>
<li><strong>Product B:</strong> Demand fluctuates with outbreaks; Rs. 4m stock expires within 3 months.</li>
<li><strong>Product C:</strong> Imported, equipment-specific, 45–90 day lead time, no alternative supplier; shortages disrupted hospitals.</li>
<li>Purchasing buys based on prior-year sales without considering outbreaks, expiry, or equipment changes. Spreadsheets are updated weekly with missing returns and incomplete batch/expiry/location details; stock is counted annually.</li>
</ul>
<p>The finance manager proposes a <strong>35-day inventory target or JIT</strong> for all categories. Sales warns shortages could threaten hospital contracts.</p>`,
`See structured parts (a)-(e).`,
{
  paper:'December 2026', section:'Section B', qno:'Question 07',
  title:'Serendib Healthcare Supplies (Pvt) Ltd (SHS) — Working Capital & Inventory',
  theoryKey:'Working capital',
  parts:[
    {
      id:'(a)', marks:5,
      prompt:'<strong>Analyse</strong> the finance manager\'s proposal based on the total inventory (include Cost of Sales, inventory turnover, and holding days using <strong>both</strong> opening/closing and quarterly-based averages).',
      answer:`1. Cost of Sales = Rs. 360m × (1 − 40%) = Rs. 216 million.

2. Opening/Closing average inventory = (12 + 24) / 2 = Rs. 18 million:
• Inventory turnover = 216 / 18 = 12.0 times
• Holding days = (18 / 216) × 360 = 30.0 days

3. Quarterly-based average inventory = (15 + 27 + 36 + 18) / 4 = 96 / 4 = Rs. 24 million:
• Inventory turnover = 216 / 24 = 9.0 times
• Holding days = (24 / 216) × 360 = 40.0 days

4. Analysis of the 35-day / JIT proposal:
• Using only opening/closing averages (30 days) misleadingly suggests SHS is already below 35 days, hiding the severe Q2–Q3 stock build-up (peak Rs. 36m).
• Quarterly averages (40 days) reveal SHS exceeds the 35-day target by 5 days. However, applying a blanket 35-day target or JIT across ALL categories is dangerous because products A, B, and C have completely different lead times and stock-out risks.`,
      why:`• Why compare both averages: Opening/closing balances are snapshots that miss seasonal peaks (Q2/Q3); daily/quarterly averages reflect true working capital tied up across the year.`
    },
    {
      id:'(b)', marks:5,
      prompt:'<strong>Calculate</strong> the cash operating cycle and potential cash released at the proposed 35-day inventory target using quarterly-based averages.',
      answer:`1. Current Cash Operating Cycle (quarterly-based):
• Inventory holding days = 40 days
• Receivable days = (50 / 360) × 360 = 50 days
• Payable days = (20 / 180) × 360 = 40 days (using credit purchases Rs. 180m)
• Cash Operating Cycle = 40 + 50 − 40 = 50 days

2. Potential cash released at 35-day target:
• Target average inventory = (35 / 360) × Rs. 216m = Rs. 21 million
• Current quarterly average inventory = Rs. 24 million
• Potential cash released = Rs. 24m − Rs. 21m = Rs. 3 million
  (New cash operating cycle = 35 + 50 − 40 = 45 days)`,
      why:`• Common mistake: Using Cost of Sales (Rs. 216m) instead of Credit Purchases (Rs. 180m) for payable days, or adding payable days instead of subtracting them.`
    },
    {
      id:'(c)', marks:5,
      prompt:'<strong>Analyse</strong> SHS\'s performance against the competitor (where relevant) and the inventory target setting, considering product categories A, B, and C.',
      answer:`Cost of Sales split (12:5:1 = 18 parts; 1 part = 216/18 = Rs. 12m):
• Product A: CoS = Rs. 144m; Avg Inv = Rs. 8m → Turnover = 18x; Holding = 20 days.
  vs Competitor (15x, 24 days): SHS outperforms the competitor on Product A!
• Product B: CoS = Rs. 60m; Avg Inv = Rs. 10m → Turnover = 6x; Holding = 60 days.
  Overstocked after outbreaks; Rs. 4m (40% of B's stock) faces imminent expiry.
• Product C: CoS = Rs. 12m; Avg Inv = Rs. 6m → Turnover = 2x; Holding = 180 days.
  Competitor benchmark is NOT relevant to B or C. Despite 180 holding days, C suffered shortages due to 45–90 day import lead times and poor reorder timing.
→ A single 35-day target is flawed: it would unnecessarily loosen A (20 days) while starving C (needs buffer for 45–90 day import lead time).`,
      why:`• Why disaggregated analysis matters: Total averages hide the fact that A is already efficient, B is overstocked/expiring, and C is suffering stock-outs.`
    },
    {
      id:'(d)', marks:6,
      prompt:'<strong>Analyse</strong> suitable demand forecasting and replenishment strategies across the product categories, considering JIT, safety stock, and customer service.',
      answer:`• Product A (Stable demand, 3-day local supply): Ideal for **JIT / frequent small deliveries** with minimal safety stock, maintaining ~15–20 holding days to preserve cash without risking hospital supply.
• Product B (Outbreak-driven, perishable): Replace backward-looking purchasing with **dynamic/driver-based forecasting** (epidemiological/hospital usage trends), shorter order cycles, and **FEFO (First-Expired, First-Out)** rotation to prevent Rs. 4m write-offs.
• Product C (45–90 day import lead time, single supplier, critical): **JIT is unsuitable**. Maintain **calculated safety stock** and a Reorder Level (ROL = max usage × max lead time), plus qualify a backup supplier to protect hospital contracts.`,
      why:`• Key principle: Match replenishment to supply/demand risk—JIT for reliable local items (A), dynamic forecasting for volatile perishables (B), safety stock + ROL for long-lead critical imports (C).`
    },
    {
      id:'(e)', marks:4,
      prompt:'<strong>Explain</strong> two (02) priority improvements to SHS\'s inventory tracking and controls.',
      answer:`1. Real-time perpetual inventory / ERP barcode system (replacing weekly spreadsheets): Record receipts, issues, returns, batch numbers, expiry dates, and bin locations immediately at transaction time, enabling automated FEFO alerts and accurate reorder triggers.
2. Cycle counting (replacing annual counts): Perform frequent, scheduled counts of high-value/critical/perishable items (ABC cycle counting) to catch shrinkage, missing returns, and record errors early.`,
      why:`• Why these two: Weekly spreadsheets with missing returns and annual counts directly cause both the Rs. 4m expiry risk in B and the stock-outs in C.`
    }
  ]
}],

['M','Investment and valuation',25,
`<p><strong>LankaPack Industries PLC (LPI)</strong> is evaluating two mutually exclusive automation projects: <strong>FlexLine Upgrade (FU)</strong> (modular, 4-year life, lower investment, expandable) and <strong>SmartPack Integrated Line (SPIL)</strong> (Rs. 160m investment, 6-year life, NPV = Rs. 9m, single-supplier proprietary imported tech, major customer contract renews only after 3 years).</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>Financial information: FU project</th><th class="num">Value</th></tr>
<tr><td>Initial equipment cost (Year 0)</td><td class="num">Rs. 60 million</td></tr>
<tr><td>Economic life / Residual value (end of Year 4)</td><td class="num">4 years / Rs. 6 million</td></tr>
<tr><td>Annual revenue at current prices (inflation 4% p.a.)</td><td class="num">Rs. 60 million</td></tr>
<tr><td>Annual variable cash costs at current prices (inflation 5% p.a.)</td><td class="num">Rs. 30 million</td></tr>
<tr><td>Annual fixed cash costs at current prices (inflation 3% p.a.)</td><td class="num">Rs. 8 million</td></tr>
<tr><td>Corporate income tax rate / Nominal discount rate</td><td class="num">30% / 12%</td></tr>
</table></div>
<p><strong>Additional info:</strong> (i) Inflation applies cumulatively from Year 1. (ii) Tax depreciation is 25% straight-line over 4 years (TWDV at Year 4 = 0). (iii) Residual disposal proceeds are taxable (incorporate balancing charge/allowance). (iv) Working capital = 10% of annual nominal revenue, invested at the start of each year (Year 1 WC in Year 0, adjusted each subsequent year, recovered at end of Year 4). (v) Tax is paid in the same year; tax relief is utilised immediately.</p>`,
`See structured parts (a)-(d).`,
{
  paper:'December 2026', section:'Section B', qno:'Question 08',
  title:'LankaPack Industries PLC (LPI) — Inflation, Tax & Mutually Exclusive Projects',
  theoryKey:'Investment and valuation',
  parts:[
    {
      id:'(a)', marks:10,
      prompt:'<strong>Calculate</strong> the net present value (NPV) of the FU project.',
      answer:`All figures in Rs. million (rounded to 2 d.p.):

1. Nominal Operating Cash Flows:
• Year 1: Rev 60(1.04)=62.40 | VC 30(1.05)=31.50 | FC 8(1.03)=8.24 → Pre-tax CF = 22.66
• Year 2: Rev 64.90 | VC 33.08 | FC 8.49 → Pre-tax CF = 23.33
• Year 3: Rev 67.49 | VC 34.73 | FC 8.74 → Pre-tax CF = 24.02
• Year 4: Rev 70.19 | VC 36.47 | FC 9.00 → Pre-tax CF = 24.72

2. Tax & Tax Depreciation (15.00/yr → Tax shield = 15 × 30% = 4.50/yr):
• Operating tax (30% of Pre-tax CF): Y1 −6.80 | Y2 −7.00 | Y3 −7.21 | Y4 −7.42
• Tax depreciation shield: +4.50 in Y1, Y2, Y3, Y4
• Year 4 Disposal: +6.00 proceeds; TWDV = 0 → Balancing charge = 6.00 → Tax = −1.80

3. Working Capital (10% of next year's nominal revenue):
• Y0: −6.24 (10% of 62.40)
• Y1: −0.25 (6.49 − 6.24)
• Y2: −0.26 (6.75 − 6.49)
• Y3: −0.27 (7.02 − 6.75)
• Y4: +7.02 (full recovery)

4. Net Cash Flows & Present Value at 12%:
• Y0: −60.00 − 6.24 = −66.24 × 1.0000 = −66.24
• Y1: 22.66 − 6.80 + 4.50 − 0.25 = +20.11 × 0.8929 = +17.96
• Y2: 23.33 − 7.00 + 4.50 − 0.26 = +20.57 × 0.7972 = +16.40
• Y3: 24.02 − 7.21 + 4.50 − 0.27 = +21.04 × 0.7118 = +14.98
• Y4: 24.72 − 7.42 + 4.50 + 6.00 − 1.80 + 7.02 = +33.02 × 0.6355 = +20.98

NPV (FU project) = −66.24 + 17.96 + 16.40 + 14.98 + 20.98 = +Rs. 4.08 million`,
      why:`• Why we use nominal (money) cash flows: Revenue (4%), variable costs (5%), and fixed costs (3%) inflate at DIFFERENT rates, and tax depreciation is fixed in nominal Rs. (not inflated). Therefore you MUST inflate each cash flow separately and discount at the 12% nominal rate.
• Common mistake: Forgetting the Year 4 balancing charge tax (−1.80m on the Rs. 6m scrap when TWDV is zero), or forgetting to recover the full cumulative Rs. 7.02m working capital at Year 4.`
    },
    {
      id:'(b)', marks:7,
      prompt:'<strong>Prepare</strong> a note to be tabled at the management meeting recommending the project to be accepted considering financial and non-financial information.',
      answer:`MEMORANDUM / BOARD NOTE — Automation Project Recommendation

• Financial comparison (Scale & Unequal Lives):
  SPIL has a higher absolute NPV (Rs. 9.00m vs FU's Rs. 4.08m), but requires 2.67× more capital (Rs. 160m vs Rs. 60m) and lasts 6 years vs 4 years.
  - Profitability Index (NPV / Initial Capital): FU = 4.08 / 66.24 ≈ 0.062 vs SPIL = 9.00 / 160 ≈ 0.056 (FU is more capital-efficient).
  - Equivalent Annual Annuity (EAA):
    FU: 4.08 / 3.0373 (4-yr AF at 12%) = Rs. 1.34m/yr
    SPIL: 9.00 / 4.1114 (6-yr AF at 12%) = Rs. 2.19m/yr (assuming identical replacement).

• Non-financial & Strategic factors:
  - Flexibility: FU is modular and can expand incrementally if demand grows, whereas SPIL locks in Rs. 160m before the major customer contract renewal in Year 3.
  - Supplier & obsolescence risk: SPIL relies on a single proprietary overseas supplier for maintenance and spares.

• Recommendation: Recommend **FlexLine Upgrade (FU)** (or defer SPIL until contract renewal) because it offers positive NPV with much lower capital at risk, higher capital efficiency, and modular flexibility against Year-3 demand uncertainty.`,
      why:`• Why raw NPV misleads here: Comparing Rs. 9m (6 yrs, Rs. 160m) directly with Rs. 4.08m (4 yrs, Rs. 60m) ignores unequal lives, capital scale, and real-options flexibility.`
    },
    {
      id:'(c)', marks:4,
      prompt:'<strong>Discuss</strong> two (02) risks that could affect the investment decision.',
      answer:`1. Demand / Contract Renewal Risk: A major customer contract is due for renewal after 3 years; if lost, SPIL's large capacity will sit idle with high fixed costs.
2. Technology & Single-Supplier Dependence Risk: SPIL uses proprietary imported technology from one supplier, exposing LPI to spare-parts delays, price hikes, FX depreciation, and rapid obsolescence.`,
      why:`• Exam tip: Ground both risks directly in the scenario facts (Year-3 contract renewal, single imported supplier).`
    },
    {
      id:'(d)', marks:4,
      prompt:'<strong>Explain</strong> appropriate appraisal adjustments or decision-making techniques to address the risks discussed in part (c) above.',
      answer:`1. Sensitivity & Scenario Analysis (or Monte Carlo Simulation): Test how much sales volume or selling price can fall before NPV turns zero, and model best/base/worst-case scenarios for the Year-3 contract renewal.
2. Real Options / Decision Trees (Phased Investment): Value FU's modular option to expand after Year 3 once the contract outcome is known, or use risk-adjusted discount rates / certainty equivalents for high-risk SPIL cash flows.`,
      why:`• Why these techniques: Sensitivity analysis quantifies how fragile NPV is, while decision trees / real options capture the value of waiting and expanding only if demand materialises.`
    }
  ]
}]
);
