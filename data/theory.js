// Topic ~ rule ~ why ~ exam trap
const TH={};`LKAS 12 Income taxes~Deferred tax = temporary difference × rate.~It matches tax with the period the asset or liability affects the accounts.~Asset carrying amount above tax base gives a liability, not an asset.
LKAS 36 Impairment~Carry at no more than recoverable amount: the higher of fair value less disposal costs and value in use.~An entity would pick the better of selling or using.~In a unit, write off goodwill first.
LKAS 40 Investment property~Property held for rent or gain; cost or fair value model.~It earns cash largely independently of the business.~Fair value changes go to profit or loss, unlike PPE revaluation.
SLFRS 2 Share-based payment~Equity-settled: grant-date fair value spread over vesting.~The cost matches the service received.~Do not remeasure equity-settled awards; cash-settled are remeasured.
SLFRS 5 Held for sale~Lower of carrying amount and fair value less costs to sell.~Value will be recovered by sale.~Stop depreciation on classification.
SLFRS 15 Revenue~Contract, obligations, price, allocate, recognise.~Revenue follows transfer of control.~Allocate on stand-alone selling prices.
SLFRS 16 Leases~Lessee records a right-of-use asset and lease liability.~The lessee controls use and owes payments.~Interest is on the opening balance.
LKAS 37 Provisions~Present obligation, probable outflow, reliable estimate.~Liabilities are not left out because timing is uncertain.~Large populations use expected value; single items the most likely outcome.
LKAS 33 EPS~Earnings for ordinary shares / weighted average shares.~It gives a comparable per-share measure.~Bonus issues restate all periods.
Group accounts~Consolidate what you control; goodwill = consideration + NCI − net assets.~The group is one economic entity.~Remove intra-group balances and unrealised profit.
Conceptual Framework~Useful information is relevant and faithfully represented.~It serves investors and lenders.~It does not override a standard.
LKAS 24 Related parties~Disclose relationships and transactions.~Terms may not be at arm's length.~Control relationships are disclosed even with no transactions.
LKAS 20 Government grants~Recognise in profit as related costs are incurred.~Income is matched with cost.~Do not credit the whole grant on receipt.
LKAS 16 PPE~Cost, then cost or revaluation model; depreciate significant parts.~Expense follows consumption.~Revaluation gains usually go to OCI.
LKAS 23 Borrowing costs~Capitalise costs of a qualifying asset.~They are part of getting it ready.~Deduct investment income on specific borrowings.
LKAS 2 Inventories~Lower of cost and net realisable value.~Assets are not carried above what they will recover.~LIFO is not allowed.
LKAS 10 Events after reporting period~Adjust if it shows a condition existing at year end.~Accounts should reflect what was true then.~Dividends declared later are not liabilities.
LKAS 8 Policies and estimates~Policies retrospective; estimates prospective.~New information is not a past mistake.~Errors are restated.
LKAS 38 Intangibles~Expense research; capitalise development meeting criteria.~Benefits must be probable.~Earlier expensed cost is never reinstated.
SLFRS 9 Financial instruments~Classify by business model and cash flows; use expected credit losses.~Losses are recognised before default.~Trade receivables without a significant financing component use lifetime losses.
LKAS 21 Foreign currency~Record at transaction rate; retranslate monetary items at closing rate.~Monetary items will be settled in cash.~Historical cost non-monetary items are not retranslated.
LKAS 28 Associates~Equity method: cost plus share of profit less dividends.~Significant influence is not control.~Do not add its assets line by line.
SLFRS 3 Business combinations~Acquisition method at fair value.~Buyer's price reflects current values.~Expense acquisition costs.
SLFRS 8 Segments~Report as management reviews the business.~Users see performance through management's eyes.~Apply the 10% and 75% tests.
Sustainability reporting~S1 general and S2 climate: governance, strategy, risk, metrics.~Investors need risks affecting prospects.~Materiality is judgement, not only a percentage.
Analysis and interpretation~Calculate, compare, explain causes, conclude.~A ratio alone says little.~Link ratios to the scenario.
LKAS 19 Employee benefits~Expense as service is given.~The cost belongs to that period.~Remeasurements go to OCI.
LKAS 41 Agriculture~Biological assets at fair value less costs to sell.~Growth changes value.~Bearer plants fall under LKAS 16.
SLFRS 13 Fair value~An exit price between market participants.~It is market based.~Use the principal market before the most advantageous.
SLFRS 1 First-time adoption~Restate the opening position.~Comparatives must be consistent.~Adjustments go to retained earnings.
Strategic management accounting~Target, life cycle, kaizen and throughput costing manage value.~Most cost is locked in early.~Protect what customers value.
Responsibility accounting~Judge on controllable results: ROI, RI, EVA, transfer prices.~Good measures align managers with the company.~ROI can reject value-adding projects.
Planning and variances~Separate price, usage, mix, yield, planning and operational.~It locates causes and responsibility.~Variances interact.
Cost of capital~Weight equity and after-tax debt at market values.~It is the return investors require.~Do not use it for a different risk.
Investment and valuation~Discount relevant cash flows; accept positive NPV.~Money has time value.~Exclude sunk costs; include working capital.
Working capital~Cycle = inventory + receivable − payable days.~Cash tied up costs finance.~Too little risks failure too.
Relevant costing~Only future, incremental cash flows.~Other costs do not change the decision.~Include opportunity cost.
CVP analysis~Break-even = fixed cost / contribution per unit or ratio.~Contribution covers fixed cost first.~Assumes constant price and mix.
Business valuation and financing~Value by earnings, cash flow or assets.~Methods give a negotiating range.~Rights issues do not by themselves create wealth.
Risk management~Hedge with forwards, money markets, options or FRAs.~It reduces uncertainty.~Hedging is not speculating for gain.
Dividend policy~Balance payout against reinvestment.~Signals and investor preferences matter in practice.~Irrelevance assumes perfect markets.
Pricing and decisions~Optimum is where marginal revenue equals marginal cost.~Further units then add nothing.~Expected value ignores risk attitude.
Balanced scorecard and benchmarking~Four linked perspectives; compare with best practice.~Profit alone is short term.~Choose few measures.
Budgeting~Plan, coordinate and control.~Targets shape behaviour.~Flex before comparing.
Data and digital~Describe, predict, prescribe from data.~Better information improves decisions.~Poor data misleads.
Learning curve~Cumulative average time per unit drops by a constant % each time cumulative output doubles: Y = a·X^b.~Repetition reduces manual labour time, so budgets and quotes must reflect lower future hours.~Do not multiply cumulative average time by incremental units; subtract Total(old) from Total(new).
Environmental management accounting~Link Physical EMA (kWh, m³, kg) with Monetary EMA (Rs.) and Material Flow Cost Accounting (MFCA).~Hiding utility and scrap costs in general overheads makes waste invisible.~Waste costs include lost raw material and conversion cost, not just disposal minus scrap proceeds.
SLFRS for SMEs~Simplified standard: expense all borrowing costs (Sec 25), cost model for PPE (Sec 17-2015), >50% control presumption (Sec 9).~Reduces compliance burden for private entities without public accountability.~Unlike full LKAS 23, borrowing costs on qualifying assets are never capitalised under SLFRS for SMEs.`.split('\n').forEach(l=>{const [t,...r]=l.split('~');TH[t]=r});
const MAP={'Consolidation':'Group accounts','Impairment and deferred tax':'LKAS 36 Impairment','Lease accounting':'SLFRS 16 Leases','Revenue with right of return':'SLFRS 15 Revenue','Transfer pricing':'Responsibility accounting','Investment appraisal':'Investment and valuation','Material variances':'Planning and variances'};
// Why each wrong option is wrong, for the first 25 questions (same order as the options)
`Wrong direction: carrying amount exceeds tax base|30% of the carrying amount ignores the tax base|Uses the tax base only
80 uses the lower figure|Compares value in use with fair value|The loss exists: 500 exceeds 450
Goodwill absorbs the loss first|Other assets come after goodwill|Inventory is outside LKAS 36
LKAS 16 applies at the date of change|It does not bypass OCI|It is not deferred income
Ignores the expected leavers|That is the full three-year cost|Does not equal one third of the expected total
Ignores costs to sell|Depreciation must stop|Measurement changes, not just disclosure
That is the stand-alone price|Not based on relative prices|Allocates the wrong proportion
Forgets the interest|Adds interest but ignores the payment|Deducts interest and ignores the payment
Includes only the major repairs|Treats 10% as needing major repairs|A provision is required
Ignores the bonus shares|Uses the wrong share count|Uses 450,000 shares
Leaves out the NCI|Does not follow consideration + NCI − net assets|Does not follow consideration + NCI − net assets
Takes 25% of the selling price|That is the cost of the goods, not the profit|Uses the wrong fraction
Ignores the bottleneck time|Ignores material cost|Is not return per hour ÷ cost per hour
70 is current cost less price|Not the required gap|A gap remains
Charges 15% on the wrong base|That is the capital charge itself|20 is ROI, not residual income
That is variable cost only, with no lost contribution|Ignores the internal saving|Ignores the lost contribution
Applies 80% once|Assumes no learning|Applies the rate to total time wrongly
Sign is wrong: more sales is favourable|Uses total contribution|Ignores contribution per unit
Ignores tax relief on debt|Takes a simple average of the rates|Counts only the equity element
Applies beta to the whole market return|Adds risk-free to beta × whole market return|Ignores beta
Ignores that the price is below 100|Ignores tax relief|Uses the tax saved as the cost
Ignores discounting|The NPV is positive|Misapplies discount factors
Uses the dividend without growth|Does not deduct growth from the cost of equity|Ignores growth altogether
Misses the factor of 2|Not the square-root formula|Overstates the order size
Adds payable days instead of deducting|Leaves out inventory days|Subtracts receivable days instead of adding`.split('\n').forEach((l,i)=>Q[i][5]=l.split('|'));
