const mc=(s,t,rows)=>rows.split('\n').forEach(l=>{const [q,o,w]=l.split('~');Q.push([s,t,q,o.split('|'),w])});
const fc=(s,t,rows)=>rows.split('\n').forEach(l=>F.push([s,t,...l.split('~')]));
mc('F','Sustainability reporting',`SLFRS S1 information is material if omitting or obscuring it could reasonably be expected to:~influence decisions of primary users|change reported profit|breach a tax law|concern any stakeholder~The test focuses on primary users of general purpose financial reports.
The four core content areas in SLFRS S1 and S2 are:~Governance, strategy, risk management, metrics and targets|Environment, social, governance, profit|Scope 1, 2, 3 and offsets|Inputs, activities, outputs, outcomes~This structure follows the TCFD recommendations.
Emissions from purchased electricity are:~Scope 2|Scope 1|Scope 3|Not reported~Scope 2 covers purchased energy.
A climate risk from a new carbon tax is a:~Transition risk|Physical risk|Liquidity risk only|Contingent asset~Policy changes are transition risks.`);
mc('F','Analysis and interpretation',`Current assets 900, inventory 300, current liabilities 500. Quick ratio?~1.2|1.8|0.6|3.0~(900 − 300) / 500.
Profit before interest and tax 240, equity 900, non-current debt 300. ROCE?~20%|26.7%|80%|16%~240 / 1,200.
Net margin 8%, asset turnover 1.5, assets to equity 2. ROE?~24%|12%|16%|11.5%~8% × 1.5 × 2.
A sale and repurchase agreement is wrongly booked as a sale near year end. Likely effect on gearing?~Understated|Overstated|No effect|Always doubled~The borrowing is left off the statement of financial position.`);
mc('F','LKAS 19 Employee benefits',`Under a defined contribution plan the employer's expense is:~the contribution due for the period|the actuarial obligation|the fund's investment return|benefits paid~The employee bears the investment risk.
Actuarial gains and losses on a defined benefit plan go to:~OCI, never recycled|Profit or loss|OCI, later recycled|Goodwill~These are remeasurements.
Opening obligation 1,000, discount rate 10%, service cost 120, benefits paid 80, closing obligation 1,200. Remeasurement loss?~60|200|160|40~Expected 1,000 + 100 + 120 − 80 = 1,140.`);
mc('F','LKAS 41 Agriculture',`Tea bushes that are bearer plants are accounted for under:~LKAS 16|LKAS 41|LKAS 2|LKAS 40~Produce growing on them is under LKAS 41.
Harvested produce is initially measured at:~fair value less costs to sell at harvest|cost|net book value|selling price~That amount becomes its cost under LKAS 2.
A biological asset's change in fair value less costs to sell goes to:~Profit or loss|OCI|Equity reserve|Deferred income~LKAS 41 recognises it in profit or loss.`);
mc('F','SLFRS 13 Fair value',`Fair value is best described as:~an exit price in an orderly transaction|an entry price|value in use|replacement cost~It is market based, not entity specific.
A quoted price in an active market for an identical asset is:~Level 1|Level 2|Level 3|Value in use~It is the most reliable input.
Without a principal market, use the:~most advantageous market|nearest market|cheapest market|seller's preferred market~Transaction costs help identify it but do not adjust fair value.`);
mc('F','SLFRS 1 First-time adoption',`Transition adjustments are generally recognised in:~retained earnings at the transition date|current profit|goodwill|OCI each year~The opening statement is restated.
The date of transition is:~the start of the earliest comparative period presented|the end of the first reporting period|the approval date|the incorporation date~The opening statement is prepared at that date.`);
mc('M','Balanced scorecard and benchmarking',`Staff training hours belong to which perspective?~Learning and growth|Financial|Customer|Internal process~It builds future capability.
A strategy map mainly shows:~cause-and-effect links between objectives|the organisation chart|cash flows|cost pools~It connects the four perspectives.
Comparing order processing with a leading firm in another industry is:~Functional benchmarking|Internal benchmarking|Competitive benchmarking|Zero-basing~The process is compared, not the product.`);
mc('M','Budgeting',`Zero-based budgeting requires:~every activity to be justified afresh|last year plus inflation|fixed budgets only|no managers' input~Activities are packaged and ranked.
A rolling budget:~adds a new period as one ends|is never revised|starts from zero monthly|covers capital only~It keeps a constant horizon.
Padding expenditure budgets is called:~budgetary slack|beyond budgeting|flexing|kaizen~It distorts control and raises ethical concerns.
Beyond Budgeting favours:~relative targets and decentralised decisions|fixed annual contracts|more line items|central approval of spending~It replaces the fixed performance contract.`);
mc('M','Data and digital',`A dashboard forecasting which customers will pay late is using:~predictive analytics|descriptive analytics|manual vouching|absorption costing~It estimates future outcomes.
The main benefit of an ERP system for budgeting is:~one integrated source of data|removal of all judgement|no need for controls|guaranteed accuracy~Functions share the same records.
Environmental management accounting would most likely:~trace waste and energy costs to their sources|ignore overheads|report only tax|replace financial statements~It makes hidden environmental costs visible.`);
fc('F','Sustainability reporting',`SLFRS S1 covers?~General requirements for sustainability-related financial disclosures.
SLFRS S2 covers?~Climate-related disclosures.
Scope 3 emissions?~Indirect value chain emissions other than purchased energy.
Physical climate risk?~Acute events or chronic shifts such as floods and rising temperatures.`);
fc('F','Analysis and interpretation',`Interest cover?~Profit before interest and tax / finance cost.
Gearing (one common form)?~Debt / (debt + equity).
Limitation of ratios?~Different policies, estimates and year-end timing reduce comparability.
Cash flow versus profit?~Profit includes accruals and non-cash items.`);
fc('F','LKAS 19 Employee benefits',`Net defined benefit liability?~Present value of obligation less fair value of plan assets.
When are termination benefits recognised?~At the earlier of when the offer cannot be withdrawn and when related restructuring costs are recognised.`);
fc('F','LKAS 41 Agriculture',`Consumable biological asset?~One to be harvested or sold, such as timber trees.
Unconditional grant for an asset at fair value less costs to sell?~Profit or loss when it becomes receivable.`);
fc('M','Budgeting',`Incremental budgeting?~Prior budget adjusted for changes.
Activity-based budgeting?~Budgets resources from forecast activity and cost drivers.
Participative budgeting risk?~Slack and slow preparation.
Top-down budgeting benefit?~Speed and strategic alignment.
Controllability principle?~Judge managers on what they can influence.
Flexed budget?~Budget restated to actual activity.`);
fc('M','Balanced scorecard and benchmarking',`Lead indicator?~A measure that predicts future results.
Lag indicator?~A measure of results already achieved.
Internal benchmarking?~Comparing units within one organisation.
Balanced scorecard limitation?~Too many measures and weak cause-and-effect evidence.
Customer profitability analysis?~Assigns revenue and cost to serve to each customer.`);
fc('M','Working capital',`EOQ assumption?~Constant demand and costs.
JIT risk?~Supply disruption and stock-outs.
Factoring?~Selling or outsourcing receivables for finance and administration.
Invoice discounting?~Borrowing against invoices while keeping collection control.
Conservative financing?~Long-term funds finance permanent and some fluctuating current assets.
Overtrading?~Expansion without enough long-term capital.
Cash budget purpose?~Forecast timing of surpluses and shortfalls.
Lockbox?~A collection service that speeds receipts.
Cost of too much inventory?~Holding, obsolescence and financing costs.`);
fc('M','Investment and valuation',`Sunk cost?~Past spending, excluded from appraisal.
Working capital in NPV?~An outflow when invested, inflow when released.
ARR?~Average accounting profit / average or initial investment.
Payback weakness?~Ignores time value and later cash flows.
Discounted payback?~Time to recover the outlay from discounted flows.
Post-completion audit?~Compares actual outcomes with the appraisal to learn lessons.
Soft capital rationing?~An internally imposed limit.
Hard capital rationing?~A limit imposed by capital markets.`);
fc('M','Data and digital',`Big data features?~Volume, velocity, variety, veracity.
Descriptive analytics?~Explains what happened.
Prescriptive analytics?~Recommends actions.
ERP?~Integrated system across business functions.
Power BI use?~Interactive variance dashboards.
Data governance?~Ownership, quality, security and lawful use of data.`);
W.push(['F','Sustainability reporting',20,`SCENARIO: A listed tea producer faces more frequent floods and a proposed carbon levy. The board wants to report only its tree-planting programme.
REQUIRED: (a) advise on disclosures under SLFRS S2, (b) comment on the board's proposal.`,`(a) Governance oversight (3); physical and transition risks and their effects on strategy and financial position, with scenario-based resilience (6); risk management process (3); Scope 1, 2 and 3 emissions and targets (4)
(b) Reporting only good news is not a fair presentation; material risks must be included; greenwashing harms trust (4)`],
['F','Analysis and interpretation',20,`SCENARIO: A company's revenue rose from 1,000 to 1,400, gross margin fell from 40% to 32%, receivable days rose from 45 to 80 and operating cash flow turned negative.
REQUIRED: Interpret the performance and recommend actions.`,`Revenue up 40% but gross profit only 400 to 448, up 12% (5)
Possible price cuts, cost increases or mix change (4)
Receivables tie up cash: looser credit, disputes or early revenue recognition (5)
Signs of overtrading; review credit control, pricing, funding and revenue cut-off (6)`],
['M','Balanced scorecard and benchmarking',20,`SCENARIO: A private hospital measures only monthly profit. Patient complaints and nurse turnover are rising.
REQUIRED: Design a balanced scorecard with one objective and measure per perspective, explain the links, and state two implementation risks.`,`Learning: retain nurses, turnover rate (3)
Process: cut waiting, average waiting time (3)
Customer: patient trust, complaints or satisfaction score (3)
Financial: sustainable margin, operating margin (3)
Links: stable staff improve process, then patient experience, then income (4)
Risks: too many measures, poor data, gaming, weak leadership support (4)`],
['M','Budgeting',20,`SCENARIO: Head office imposes last year's budget plus 5%. Managers spend any surplus in March and pad requests.
REQUIRED: Evaluate the problem and recommend an alternative budgeting approach.`,`Incremental budgets carry forward waste; imposed targets weaken motivation (5)
Year-end spending and slack are behavioural and ethical problems (5)
Options: zero-based, activity-based, rolling, participative or Beyond Budgeting, with costs and benefits (6)
Recommend a justified mix, for example zero-based review of support costs with rolling forecasts (4)`]);
const EXTRA=['Risk management','Business valuation and financing','Dividend policy','Pricing and decisions','CVP analysis'];
for(const a of [Q,F,W])for(const x of a)if(x[0]=='M'&&EXTRA.includes(x[1]))x[1]='Extra: '+x[1];
