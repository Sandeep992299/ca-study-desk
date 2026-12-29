const S={F:"CL-25-1 Corporate Financial Reporting",M:"CL-25-2 Advanced Management Accounting & Finance"};
// MCQ: [subject, topic, question, [correct, wrong...], explanation]
const Q=[
["F","LKAS 12 Income taxes","An asset has a carrying amount of 800 and a tax base of 500. Tax rate 30%. What is the deferred tax balance?",["Liability 90","Asset 90","Liability 240","Liability 150"],"Taxable temporary difference 800 − 500 = 300; × 30% = 90 liability."],
["F","LKAS 36 Impairment","Carrying amount 500, fair value less costs of disposal 420, value in use 450. Impairment loss?",["50","80","30","Nil"],"Recoverable amount is the higher of 420 and 450. Loss = 500 − 450."],
["F","LKAS 36 Impairment","An impairment loss on a cash-generating unit is allocated first to:",["Goodwill","All assets pro rata","Property, plant and equipment","Inventory"],"Goodwill first, then other assets in scope pro rata on carrying amount."],
["F","LKAS 40 Investment property","Owner-occupied property (cost model) becomes investment property to be carried at fair value. Fair value exceeds carrying amount, with no earlier impairment. The increase goes to:",["Revaluation surplus through OCI","Profit or loss","Retained earnings directly","Deferred income"],"At the date of change the difference is treated as an LKAS 16 revaluation."],
["F","SLFRS 2 Share-based payment","100 employees each get 200 equity-settled options, grant-date fair value 15, vesting after 3 years. 90% are expected to stay. Year 1 expense?",["90,000","100,000","270,000","30,000"],"100 × 90% × 200 × 15 × 1/3 = 90,000."],
["F","SLFRS 5 Held for sale","Carrying amount 300, fair value 290, costs to sell 20. Measure on classification as held for sale:",["270, and stop depreciating","290, and stop depreciating","270, and keep depreciating","300, with disclosure only"],"Lower of carrying amount (300) and fair value less costs to sell (270)."],
["F","SLFRS 15 Revenue","Contract price 120,000 covers equipment (stand-alone 100,000) and service (stand-alone 50,000). Revenue allocated to equipment?",["80,000","100,000","70,000","60,000"],"120,000 × 100/150."],
["F","SLFRS 16 Leases","Lease liability 248.69 at 10%, payments of 100 yearly in arrears. Liability at end of year 1?",["173.56","148.69","273.56","223.82"],"248.69 + 24.87 interest − 100 = 173.56."],
["F","LKAS 37 Provisions","1,000 units sold with warranty: 10% need repairs of 2,000 each and 5% need repairs of 10,000 each. Provision?",["700,000","500,000","1,200,000","Nil"],"Expected value: 100 × 2,000 + 50 × 10,000."],
["F","LKAS 33 EPS","Profit 1,200,000; 400,000 shares all year; then a 1 for 4 bonus issue before approval of accounts. Basic EPS?",["2.40","3.00","2.00","2.67"],"Bonus shares are included retrospectively: 1,200,000 / 500,000."],
["F","Group accounts","Consideration 900, NCI at fair value 200, identifiable net assets 850. Goodwill?",["250","50","450","150"],"900 + 200 − 850."],
["F","Group accounts","Goods sold within the group at a 25% mark-up on cost; 50,000 (selling price) remain in inventory. Unrealised profit?",["10,000","12,500","40,000","5,000"],"Mark-up on cost: 50,000 × 25/125."],
["M","Strategic management accounting","Selling price 100, material 40, bottleneck time 0.5 hour, factory cost per bottleneck hour 80. Throughput accounting ratio?",["1.50","0.75","2.50","1.20"],"Return per hour (100 − 40)/0.5 = 120; 120/80 = 1.5."],
["M","Strategic management accounting","Market price 500, required margin 20% of price, current cost 430. Cost gap?",["30","70","13","Nil"],"Target cost 400; gap 430 − 400."],
["M","Responsibility accounting","Profit 300, capital employed 1,500, cost of capital 15%. Residual income?",["75","45","225","20"],"300 − 15% × 1,500."],
["M","Responsibility accounting","Variable cost 60, market price 100, saving on internal sales 5, no spare capacity. Minimum transfer price?",["95","60","100","55"],"Marginal cost 55 plus lost contribution (100 − 60 = 40) = 95."],
["M","Planning and variances","80% learning curve, first unit takes 100 hours. Total hours for 4 units?",["256","320","400","204.8"],"Cumulative average at 4 units = 64; × 4."],
["M","Planning and variances","Budget sales 1,000 units, actual 1,100, standard contribution 20. Sales volume contribution variance?",["2,000 favourable","2,000 adverse","22,000 favourable","100 favourable"],"100 extra units × 20."],
["M","Cost of capital","Equity 600 at 15%, debt 400 at 10% pre-tax, tax 30%, market values. WACC?",["11.8%","13.0%","12.5%","9.0%"],"0.6 × 15% + 0.4 × 7% = 11.8%."],
["M","Cost of capital","Risk-free 8%, market return 14%, beta 1.2. Cost of equity?",["15.2%","16.8%","24.8%","14.0%"],"8 + 1.2 × (14 − 8)."],
["M","Cost of capital","Irredeemable debt: annual interest 12, ex-interest price 96, tax 30%. Post-tax cost?",["8.75%","8.40%","12.50%","3.75%"],"12 × 0.7 / 96."],
["M","Investment and valuation","Outlay 1,000; inflows 600 at the end of years 1 and 2; rate 10%. NPV?",["41","200","−41","91"],"545.45 + 495.87 − 1,000 = 41."],
["M","Investment and valuation","Dividend just paid 10, growth 5%, cost of equity 15%. Share value?",["105","100","70","66.67"],"10 × 1.05 / (0.15 − 0.05)."],
["M","Working capital","Annual demand 10,000, cost per order 200, holding cost per unit 4. EOQ?",["1,000","707","500","2,000"],"√(2 × 10,000 × 200 / 4)."],
["M","Working capital","Inventory days 60, receivable days 45, payable days 30. Cash operating cycle?",["75 days","135 days","15 days","45 days"],"60 + 45 − 30."]];
// Flashcards: [subject, topic, front, back]
const F=[
["F","Conceptual Framework","Two fundamental qualitative characteristics?","Relevance and faithful representation."],
["F","LKAS 36 Impairment","Recoverable amount?","Higher of fair value less costs of disposal and value in use."],
["F","LKAS 12 Income taxes","When is a deferred tax asset recognised?","When it is probable that taxable profit will be available to use the deductible difference or loss."],
["F","SLFRS 15 Revenue","The five steps?","Contract, performance obligations, transaction price, allocation, recognition."],
["F","LKAS 37 Provisions","Three recognition conditions?","Present obligation from a past event, probable outflow, reliable estimate."],
["F","SLFRS 5 Held for sale","When is a sale highly probable?","Committed plan, active search for buyer, reasonable price, completion expected within one year, unlikely to change."],
["F","LKAS 24 Related parties","Is a director's spouse a related party?","Yes. Close family of key management personnel."],
["F","LKAS 20 Government grants","Two presentations for an asset grant?","Deferred income, or deduction from the asset's carrying amount."],
["M","Cost of capital","Why is debt adjusted by (1 − t)?","Interest is tax deductible."],
["M","Responsibility accounting","Weakness of ROI?","Managers may reject projects that beat the cost of capital but lower their current ROI."],
["M","Strategic management accounting","Target cost formula?","Target price minus required profit."],
["M","Strategic management accounting","Four balanced scorecard perspectives?","Financial, customer, internal process, learning and growth."],
["M","Investment and valuation","When can NPV and IRR disagree?","Mutually exclusive projects differing in scale or timing. Prefer NPV."],
["M","Working capital","Signs of overtrading?","Rapid sales growth, falling liquidity, rising payables and overdraft."]];
// Written: [subject, topic, marks, question, model answer and marking points]
const W=[
["F","LKAS 36 Impairment",10,"A CGU has goodwill 100, plant 400 and buildings 500. Recoverable amount is 810. No individual asset values are known. Show the allocation and explain the reversal rules.","Carrying 1,000 − 810 = loss 190 (2)\nGoodwill written off: 100 (2)\nRemaining 90 split 400:500. Plant 40, buildings 50 (3)\nPlant 360, buildings 450 (1)\nGoodwill impairment is never reversed. Other assets may be reversed if estimates change, capped at the depreciated amount had there been no impairment (2)"],
["F","SLFRS 16 Leases",8,"Lease: 3 payments of 100 in arrears, implicit rate 10%. Show initial measurement and year 1 charges, assuming no other costs and straight-line depreciation over 3 years.","Liability and right-of-use asset 248.69 (3)\nInterest 24.87 (2)\nDepreciation 82.90 (2)\nClosing liability 173.56 (1)"],
["M","Responsibility accounting",10,"Division A: profit 300, capital 1,500. A project needs 500 and earns 90 a year. Cost of capital 15%. Advise using ROI and RI.","ROI now 20%; project 18%; combined 390/2,000 = 19.5% (4)\nRI now 75; project 15; combined 90 (3)\nAccept: return beats 15%. An ROI-judged manager may reject it, a goal congruence problem (3)"],
["M","Investment and valuation",10,"Explain why NPV is preferred to IRR, and give two limits of NPV in practice.","NPV measures absolute wealth added (2)\nAssumes reinvestment at cost of capital (2)\nIRR may give multiple rates or wrong ranking (2)\nLimits: depends on uncertain forecasts and discount rate (2); ignores managerial flexibility unless real options are valued (2)"]];
