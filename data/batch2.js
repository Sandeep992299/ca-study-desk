const add=(s,rows)=>rows.forEach(r=>{const [t,q,opts,why]=r.split('~');Q.push([s,t,q,opts.split('|'),why])});
add('F',[
'LKAS 16 PPE~A revaluation decrease of 40 was charged to profit or loss. The asset is now revalued upward by 100 (ignore depreciation effects). Treatment?~40 to profit or loss, 60 to OCI|100 to OCI|100 to profit or loss|60 to profit or loss, 40 to OCI~Reverse the earlier expense first; the excess goes to revaluation surplus.',
'LKAS 23 Borrowing costs~500 is borrowed at 12% specifically for a qualifying asset under construction all year. Surplus funds earned 10. Amount capitalised?~50|60|70|10~Actual interest 60 less temporary investment income 10.',
'LKAS 2 Inventories~Cost 80, expected selling price 90, costs to sell 15. Carrying amount?~75|80|90|65~Lower of cost (80) and net realisable value (90 − 15).',
'LKAS 10 Events after reporting period~A customer who owed money at year end is declared insolvent before approval of the accounts. This is normally:~An adjusting event|A non-adjusting event with disclosure|A change in accounting policy|A prior period error~It gives evidence of a credit loss existing at the reporting date.',
'LKAS 10 Events after reporting period~A dividend is declared after year end but before approval. Treatment?~Disclose, with no liability|Recognise a liability|Deduct from profit|Ignore completely~There was no obligation at the reporting date.',
'LKAS 8 Policies and estimates~The remaining useful life of a machine is revised. Apply the change:~Prospectively|Retrospectively with restatement|Through opening retained earnings|Only in notes~A change in estimate affects current and future periods.',
'LKAS 38 Intangibles~Research costs 30. Development costs 70, of which 20 arose before the recognition criteria were met. Capitalise?~50|70|100|20~Only development spending after all criteria are met.',
'LKAS 37 Provisions~Fulfilling an onerous contract loses 90; cancelling costs 60. Provision (assume no asset impairment)?~60|90|150|30~Least net cost of exiting the contract.',
'SLFRS 9 Financial instruments~For equity elected at fair value through OCI, on disposal the accumulated OCI gain is:~Never reclassified to profit or loss|Reclassified to profit or loss|Deducted from cost|Shown as revenue~It may be transferred within equity. Dividends usually go to profit or loss.',
'LKAS 21 Foreign currency~A USD 1,000 payable recorded at Rs 300 is unpaid at year end when the rate is Rs 320. Result?~Loss of Rs 20,000|Gain of Rs 20,000|No entry|Rs 20,000 in OCI~Monetary items are retranslated at the closing rate through profit or loss.',
'LKAS 28 Associates~A 30% associate cost 500. Its profit is 200 and total dividend 40. Carrying amount?~548|560|500|660~500 + 60 share of profit − 12 dividend.',
'SLFRS 3 Business combinations~Legal fees for acquiring a subsidiary are:~Expensed|Added to goodwill|Deducted from NCI|Deferred and amortised~Acquisition-related costs are not part of consideration.',
'LKAS 33 EPS~100,000 options have exercise price 30; average share price is 50. Extra shares for diluted EPS?~40,000|100,000|60,000|20,000~100,000 × (50 − 30) / 50.',
'SLFRS 8 Segments~The usual quantitative threshold for a reportable segment is:~10% of revenue, profit or loss, or assets|5% of revenue only|25% of equity|50% of assets~Any one of the three 10% tests; then check 75% external revenue coverage.',
'LKAS 37 Provisions~An inflow from a claim is probable but not virtually certain. Treatment?~Disclose a contingent asset|Recognise an asset|Recognise income|No disclosure~Recognition needs virtual certainty.']);
add('M',[
'Relevant costing~Material in stock: book value 10, scrap sale value 8, replacement 12. It has no other use. Relevant cost per unit for a one-off order?~8|10|12|0~Using it forgoes the sale proceeds.',
'Relevant costing~Make: variable cost 40, avoidable fixed cost 5. Buy price 47. Decision per unit?~Make, saving 2|Buy, saving 7|Buy, saving 2|Make, saving 7~Relevant make cost 45 against 47.',
'Relevant costing~Sell at split-off for 50, or process further for 35 and sell for 80. Decision?~Sell at split-off; processing loses 5|Process; gain 30|Process; gain 45|Indifferent~Incremental revenue 30 is below incremental cost 35.',
'CVP analysis~Fixed costs 600,000; contribution to sales ratio 40%. Break-even revenue?~1,500,000|240,000|1,000,000|840,000~600,000 / 0.4.',
'CVP analysis~Budget sales 2,000,000; break-even 1,500,000. Margin of safety?~25%|33%|75%|20%~500,000 / 2,000,000.',
'Investment and valuation~Money rate 15.5%, inflation 5%. Real rate?~10.0%|10.5%|20.5%|9.5%~1.155 / 1.05 − 1.',
'Investment and valuation~NPV is 50 at 10% and −25 at 15%. Interpolated IRR?~13.3%|12.5%|11.7%|16.7%~10 + 50/75 × 5.',
'Investment and valuation~PV of costs 1,000 over a 3-year cycle; annuity factor 2.4869. Equivalent annual cost?~402|333|249|2,487~1,000 / 2.4869.',
'Investment and valuation~Capital 200, indivisible projects (cost, NPV): A 100, 30; B 200, 50; C 100, 28. Choose:~A and C|B only|A only|A and B~A and C give 58, more than B at 50.',
'Cost of capital~Asset beta 1.0, debt to equity 0.5, tax 30%, debt beta zero. Equity beta?~1.35|1.50|0.74|1.15~1.0 × (1 + 0.7 × 0.5).',
'Risk management~USD 100,000 receivable, forward rate Rs 305, spot on receipt Rs 295. Rupees received with a forward hedge?~30.5 million|29.5 million|30.0 million|1.0 million~The forward fixes the rate.',
'Dividend policy~In perfect markets, Modigliani and Miller argue dividend policy:~Does not affect firm value|Should maximise payout|Should be zero payout|Sets the cost of debt~Value depends on investment decisions.',
'Strategic management accounting~Set-up cost 500,000 for 100 set-ups. A product uses 8. ABC charge?~40,000|5,000|8,000|62,500~5,000 per set-up × 8.',
'Planning and variances~Variable cost 12 a unit, fixed cost 5,000, actual output 1,000, actual cost 18,000. Flexed cost variance?~1,000 adverse|1,000 favourable|13,000 adverse|6,000 adverse~Flexed budget 17,000.',
'Responsibility accounting~Adjusted NOPAT 500, adjusted capital 3,000, WACC 12%. EVA?~140|360|440|60~500 − 12% × 3,000.']);
`Conceptual Framework~Definition of an asset?~A present economic resource controlled by the entity as a result of past events.
Conceptual Framework~Definition of a liability?~A present obligation to transfer an economic resource as a result of past events.
LKAS 16 PPE~Name costs excluded from PPE cost.~Admin overheads, training, advertising and abnormal waste.
LKAS 23 Borrowing costs~When does capitalisation start?~When expenditure and borrowing costs are being incurred and construction activity has begun.
LKAS 38 Intangibles~Development capitalisation criteria?~Technical feasibility, intention, ability to use or sell, probable benefits, resources, reliable measurement.
LKAS 2 Inventories~Which cost formula is not allowed?~LIFO.
LKAS 21 Foreign currency~Rate for non-monetary items at historical cost?~The transaction date rate.
LKAS 28 Associates~Usual presumption of significant influence?~20% or more of voting power, unless shown otherwise.
SLFRS 3 Business combinations~Measurement period limit?~One year from acquisition date.
SLFRS 9 Financial instruments~Three expected credit loss stages?~12-month losses; lifetime losses after significant increase in risk; credit-impaired.`.split('\n').forEach(l=>F.push(['F',...l.split('~')]));
`Relevant costing~What is an opportunity cost?~The benefit forgone from the next best alternative.
CVP analysis~Key assumption about costs?~Variable cost per unit and total fixed cost stay constant in the relevant range.
Investment and valuation~Relationship of money, real and inflation rates?~(1 + money) = (1 + real) × (1 + inflation).
Risk management~Forward versus futures?~Forwards are tailored and over the counter; futures are standardised and exchange traded.
Cost of capital~When is current WACC a suitable discount rate?~When business risk and capital structure stay broadly unchanged.
Planning and variances~Why flex a budget?~To compare actual costs with the allowance for actual output.
Responsibility accounting~EVA formula?~Adjusted operating profit after tax minus WACC × adjusted capital.
Working capital~Aggressive financing policy?~Short-term funds finance some permanent current assets: cheaper but riskier.
Strategic management accounting~Stages of life cycle costing?~Design, introduction, growth, maturity, decline and disposal.
Dividend policy~Signalling effect?~Dividend changes are read as information about future prospects.`.split('\n').forEach(l=>F.push(['M',...l.split('~')]));
