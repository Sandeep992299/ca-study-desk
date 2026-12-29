const bank=(t,rows)=>rows.split('\n').forEach(l=>{const [q,o,w]=l.split('~');Q.push(['M',t,q,o.split('|'),w])});
bank('Working capital',`A 2% discount is offered for paying on day 10 instead of day 40. Simple annual cost of refusing it (365 days)?~24.8%|24.3%|18.6%|2.0%~2/98 × 365/30.
Credit sales 3,650,000; receivable days fall from 60 to 45; finance costs 12%. Annual saving?~18,000|150,000|72,000|54,000~Receivables fall 150,000 × 12%.
Miller-Orr: lower limit 10,000 and spread 30,000. Return point?~20,000|25,000|40,000|15,000~Lower limit + one third of spread.
Baumol: annual cash need 1,000,000, cost per transaction 500, interest 10%. Optimal amount?~100,000|70,711|10,000|316,228~√(2 × 1,000,000 × 500 / 0.10).
Maximum usage 100 units a day; maximum lead time 10 days. Reorder level?~1,000|100|500|2,000~Maximum usage × maximum lead time.`);
bank('Cost of capital',`Preference dividend 12, ex-dividend price 80. Cost of preference capital?~15%|12%|10.5%|9.6%~12/80; no tax relief.
Dividend just paid 4, ex-dividend price 42, growth 5%. Cost of equity?~15.0%|14.5%|9.5%|10.0%~4 × 1.05 / 42 + 5%.
Retention ratio 40%, return on reinvestment 15%. Expected dividend growth?~6%|9%|15%|40%~g = b × r.
Equity beta 1.4, debt to equity 0.5, tax 30%, debt beta zero. Asset beta?~1.04|0.93|1.89|1.40~1.4 / (1 + 0.7 × 0.5).`);
bank('Investment and valuation',`Outlay 500; inflows 150, 200, 300, arising evenly. Payback?~2.5 years|2.0 years|3.0 years|2.2 years~350 after 2 years; 150/300 of year 3.
Outlay 900; inflow 120 a year for ever from year 1; rate 12%. NPV?~100|1,000|−780|120~120/0.12 − 900.
Free cash flow next year 50, growth 4% for ever, WACC 12%. Value?~625|417|650|1,250~50 / (0.12 − 0.04).
NPV 60; present value of the initial outlay 400. Sensitivity to the outlay?~15%|6.7%|85%|24%~60/400.
An option to abandon a project resembles:~A put option|A call option|A forward|A swap~It gives a right to sell or exit at a salvage value.`);
bank('Business valuation and financing',`Earnings 80m and a comparable P/E of 9. Equity value?~720m|89m|8.9m|640m~80 × 9.
Rights issue 1 for 4 at 40; current price 50. Theoretical ex-rights price?~48|45|46|42~(4 × 50 + 40) / 5.
A values 1,000, B 400, combined 1,600. A pays 520 for B. Gain to A shareholders?~80|200|120|600~Synergy 200 less premium 120.`);
bank('Risk management',`USD 102,000 is receivable in 1 year. USD borrowing 2%, Rs deposit 10%, spot 300. Money market hedge proceeds?~Rs 33.0m|Rs 30.6m|Rs 30.0m|Rs 33.7m~Borrow 100,000; convert to 30m; deposit at 10%.
Spot Rs/USD 300; one-year rates Rs 10%, USD 4%. Forward by interest rate parity?~317.3|283.6|318.0|312.0~300 × 1.10/1.04.
A USD importer wanting protection but keeping upside should buy:~A USD call option|A USD put option|A USD forward sale|An interest rate swap~The call caps the rupee cost.
A borrower holds a 6-month FRA at 10% on 1,000,000; the reference rate is 12%. Compensation before discounting?~10,000 received|10,000 paid|20,000 received|60,000 received~1,000,000 × 2% × 6/12.`);
bank('Planning and variances',`Standard mix 50:50 of A at 10 and B at 20. Actual A 600, B 400. Mix variance?~1,000 favourable|1,000 adverse|500 favourable|Nil~(100 × 10) adverse and (100 × 20) favourable.
Standard input for actual output 950; actual input 1,000; standard average price 15. Yield variance?~750 adverse|750 favourable|500 adverse|15,000 adverse~50 × 15.
Original price 10, revised 12, actual 11.5, quantity 1,000. Planning and operational price variances?~2,000 adverse and 500 favourable|2,000 favourable and 500 adverse|1,500 adverse and nil|500 adverse and 1,000 favourable~(12 − 10) and (12 − 11.5), each × 1,000.
Standard price 50, actual 48, units sold 1,000. Sales price variance?~2,000 adverse|2,000 favourable|48,000 adverse|Nil~(48 − 50) × 1,000.`);
bank('Strategic management accounting',`Inspection of incoming materials is which quality cost?~Appraisal|Prevention|Internal failure|External failure~It checks conformity.
The first step in the theory of constraints is to:~Identify the constraint|Elevate the constraint|Subordinate other processes|Buy capacity~The other steps depend on it.
Kaizen costing focuses on:~Small continuous reductions during production|Setting cost at design only|Annual standard setting|Allocating joint costs~It applies in the manufacturing stage.`);
bank('Pricing and decisions',`Profit 200 with probability 0.6, otherwise −50. Expected value?~100|120|75|150~0.6 × 200 − 0.4 × 50.
Option A pays 200 or −50 (probabilities 0.6, 0.4); B pays 80 in both. Value of perfect information?~52|152|100|20~Perfect 152 less best expected value 100.
Using the same payoffs, a maximin decision maker chooses:~B|A|Either|Neither~B has the better worst outcome.
Demand P = 500 − 2Q and marginal cost 100. Profit-maximising price?~300|100|250|400~MR = 500 − 4Q = 100, so Q = 100.`);
