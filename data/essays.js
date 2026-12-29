// Additional Full Corporate Level Practice Essays (CL-25-1 & CL-25-2)
W.push(
['F','Group accounts',25,
`<p><strong>Serendib Holdings PLC (SHP)</strong> prepares consolidated financial statements as at <strong>31 March 2026</strong>. On <strong>1 July 2025</strong>, SHP acquired <strong>75%</strong> of the ordinary shares of <strong>Lanka Logistics (Pvt) Ltd (LLL)</strong>. The purchase consideration comprised:</p>
<ul>
<li>Immediate cash payment of <strong>Rs. 1,200 million</strong>;</li>
<li>Deferred cash consideration of <strong>Rs. 242 million</strong> payable on 1 July 2027 (SHP's cost of capital is <strong>10% p.a.</strong>); and</li>
<li>Contingent cash consideration with an acquisition-date fair value of <strong>Rs. 100 million</strong>. By 31 March 2026, LLL's post-acquisition revenue exceeded targets, increasing the fair value of this contingent liability to <strong>Rs. 130 million</strong>.</li>
</ul>
<p>On 1 April 2025, LLL's equity comprised stated capital of <strong>Rs. 500 million</strong> and retained earnings of <strong>Rs. 460 million</strong>. LLL earned a profit after tax of <strong>Rs. 240 million</strong> evenly throughout the year ended 31 March 2026 (no dividends). At 1 July 2025, LLL's land had a fair value <strong>Rs. 80 million</strong> above carrying amount, and its plant had a fair value <strong>Rs. 60 million</strong> above carrying amount (remaining useful life 5 years, straight-line).</p>
<p>After acquisition, LLL sold goods to SHP for <strong>Rs. 100 million</strong> at a <strong>20% gross profit margin</strong>; 40% of these goods remained in SHP's closing inventory at 31 March 2026. SHP measures NCI at its proportionate share of identifiable net assets. SHP's own retained earnings at 31 March 2026 (before any consolidation, unwinding, or remeasurement adjustments) are <strong>Rs. 2,000 million</strong>. Ignore deferred tax.</p>`,
`See structured parts (a)-(d).`,
{
  paper:'Practice Paper', section:'Section B', qno:'Practice Q1',
  title:'Serendib Holdings PLC — Deferred & Contingent Consideration in Consolidation',
  theoryKey:'Group accounts',
  parts:[
    {
      id:'(a)', marks:10,
      prompt:'<strong>Calculate</strong> the goodwill arising on the acquisition of LLL as at 1 July 2025.',
      answer:`1. Fair Value of Consideration Transferred (1 July 2025):
• Immediate cash: Rs. 1,200.0m
• Deferred consideration (2 years at 10%): 242 / (1.10)² = 242 / 1.21 = Rs. 200.0m
• Contingent consideration (acquisition-date FV): Rs. 100.0m
Total Consideration = Rs. 1,500.0 million

2. Fair Value of LLL's Identifiable Net Assets at 1 July 2025:
• Stated capital: Rs. 500.0m
• Pre-acquisition retained earnings (1 Apr + 3 months profit): 460 + (240 × 3/12) = Rs. 520.0m
• Fair value uplifts: Land +80.0m + Plant +60.0m = Rs. 140.0m
Total Net Assets at acquisition = Rs. 1,160.0 million

3. NCI at Acquisition (Proportionate share = 25%):
25% × Rs. 1,160.0m = Rs. 290.0 million

4. Goodwill:
1,500.0 + 290.0 − 1,160.0 = Rs. 630.0 million`,
      why:`• Why we discount deferred consideration: Under SLFRS 3, all consideration is measured at acquisition-date fair value (present value).
• Common mistake: Using the nominal Rs. 242m instead of Rs. 200m, or using the year-end Rs. 130m contingent consideration instead of the acquisition-date Rs. 100m!`
    },
    {
      id:'(b)', marks:7,
      prompt:'<strong>Calculate</strong> the Non-Controlling Interest (NCI) as at 31 March 2026.',
      answer:`1. LLL Post-Acquisition Profit (9 months: 1 Jul 2025 – 31 Mar 2026):
• Unadjusted profit (9/12 × 240m): Rs. 180.0m
• Less: Extra depreciation on plant FV uplift (60m / 5 yrs × 9/12): (Rs. 9.0m)
• Less: Unrealised profit (PURP) on upstream sale (LLL → SHP):
  100m × 40% unsold × 20% margin = (Rs. 8.0m)
Adjusted post-acquisition profit = Rs. 163.0 million

2. NCI at 31 March 2026:
• NCI at acquisition: Rs. 290.00m
• Plus NCI share of adjusted post-acq profit (25% × 163.0m): Rs. 40.75m
NCI at 31 March 2026 = Rs. 330.75 million`,
      why:`• Why PURP reduces LLL's profit (and NCI): Because the subsidiary (LLL) is the SELLER ("upstream" sale), the unrealised profit sits in LLL's books, so both the parent (75%) and NCI (25%) share the deduction.`
    },
    {
      id:'(c)', marks:5,
      prompt:'<strong>Calculate</strong> Group Retained Earnings as at 31 March 2026.',
      answer:`• SHP's own retained earnings: Rs. 2,000.00m
• Plus SHP share of LLL post-acq profit (75% × 163.0m): +Rs. 122.25m
• Less: Unwinding of discount on deferred consideration (9 months: 200m × 10% × 9/12): −Rs. 15.00m
• Less: Remeasurement loss on contingent consideration liability (130m − 100m): −Rs. 30.00m
Group Retained Earnings = Rs. 2,077.25 million`,
      why:`• Why unwinding and remeasurement hit Group Retained Earnings: Both are post-acquisition finance/fair-value expenses of the parent in profit or loss—never adjust goodwill for them!`
    },
    {
      id:'(d)', marks:3,
      prompt:'<strong>Explain</strong> the accounting treatment of the contingent consideration remeasurement from Rs. 100m to Rs. 130m.',
      answer:`Under SLFRS 3, contingent consideration classified as a financial liability is initially measured at fair value (Rs. 100m) at the acquisition date and included in goodwill. Subsequent changes in fair value resulting from post-acquisition events (such as LLL exceeding post-acquisition revenue targets) are NOT measurement-period adjustments; therefore, the Rs. 30m increase is recognised in **profit or loss** (finance/operating expense) and **goodwill remains unchanged**.`,
      why:`• Key rule: Only new information about facts that existed AT the acquisition date (within the 12-month measurement period) adjusts goodwill.`
    }
  ]
}],

['F','SLFRS 15 Revenue',20,
`<p><strong>Ceylon Tech Solutions PLC (CTS)</strong> sells enterprise hardware with a 30-day right of return. Near the year ended 31 March 2026, CTS delivered <strong>1,000 units</strong> at <strong>Rs. 10,000 each</strong> (cost <strong>Rs. 6,000 per unit</strong>) on credit. Based on historical return rates, CTS reliably estimates that <strong>5% of units</strong> will be returned for a full refund.</p>
<p>The Chief Financial Officer (CFO), whose annual performance bonus depends on achieving a revenue target, instructs you (the Financial Controller, a Chartered Accountant) to recognise the full <strong>Rs. 10 million</strong> as revenue and ignore the expected returns, arguing that "the goods have been delivered and returns haven't happened yet."</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Paper', section:'Section A', qno:'Practice Q2',
  title:'Ceylon Tech Solutions PLC — SLFRS 15 Right of Return & Ethics',
  theoryKey:'SLFRS 15 Revenue',
  parts:[
    {
      id:'(a)', marks:10,
      prompt:'<strong>Determine</strong> the correct accounting treatment (with journal entries) for the sale under SLFRS 15 Revenue from Contracts with Customers.',
      answer:`Under SLFRS 15 (Variable Consideration & Sale with a Right of Return):
An entity only recognises revenue for consideration to which it expects to be entitled (95% = 950 units).

1. Revenue & Refund Liability:
• Expected non-returned units = 1,000 × 95% = 950 units → Revenue = 950 × Rs. 10,000 = Rs. 9,500,000
• Expected returns = 50 units → Refund liability = 50 × Rs. 10,000 = Rs. 500,000
  Dr Trade receivables: Rs. 10,000,000
    Cr Revenue: Rs. 9,500,000
    Cr Refund liability: Rs. 500,000

2. Cost of Sales & Right-of-Return Asset:
• Cost of units expected to be kept = 950 × Rs. 6,000 = Rs. 5,700,000 → Cost of sales
• Right to recover goods = 50 × Rs. 6,000 = Rs. 300,000 → Right-of-return asset (Inventory/Current Asset)
  Dr Cost of sales: Rs. 5,700,000
  Dr Right-of-return asset: Rs. 300,000
    Cr Inventory: Rs. 6,000,000`,
      why:`• Why we record BOTH a refund liability and a return asset: You cannot net them off! The customer owes Rs. 10m (or gets a Rs. 0.5m refund), and CTS expects to recover Rs. 0.3m of physical inventory.`
    },
    {
      id:'(b)', marks:10,
      prompt:'<strong>Examine</strong> the ethical issues arising from the CFO\'s instruction under the CA Sri Lanka Code of Ethics and outline the actions you should take.',
      answer:`1. Fundamental Principles & Threats:
• Threats to CFO: **Self-interest threat** (bonus tied to revenue target).
• Threats to Financial Controller: **Intimidation threat** (pressure from a senior superior) and **self-interest threat** (job security).
• Fundamental principles at risk: **Integrity** (knowingly issuing misleading financial statements), **Objectivity** (allowing bias/undue influence), and **Professional Behaviour**.

2. Required Actions:
• Refuse to record the non-compliant Rs. 10m revenue; explain the mandatory SLFRS 15 right-of-return rules objectively to the CFO.
• Document all discussions, evidence of historical 5% return rates, and your technical memo.
• If the CFO persists, escalate internally to the **Audit Committee / Board of Directors** (those charged with governance).
• Seek confidential ethical advice from **CA Sri Lanka** or legal counsel; if unresolved, consider dissociating from the misleading financial statements (and resignation as a last resort).`,
      why:`• Exam tip: Always name the specific threats (Self-interest, Intimidation) AND the specific fundamental principles (Integrity, Objectivity, Professional Behaviour), then give a clear escalation ladder.`
    }
  ]
}],

['M','Extra: Risk management',20,
`<p><strong>Lanka Imports (Pvt) Ltd</strong> must pay <strong>USD 500,000</strong> to an overseas supplier in <strong>6 months</strong>. Market rates:</p>
<ul>
<li>Spot exchange rate: <strong>Rs. 300.00 / USD</strong></li>
<li>6-month forward rate: <strong>Rs. 309.00 / USD</strong></li>
<li>USD deposit rate: <strong>4% p.a.</strong> (2% for 6 months) | LKR borrowing rate: <strong>12% p.a.</strong> (6% for 6 months)</li>
</ul>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Paper', section:'Section B', qno:'Practice Q3',
  title:'Lanka Imports (Pvt) Ltd — Forward vs Money Market Hedge',
  theoryKey:'Risk management',
  parts:[
    {
      id:'(a)', marks:12,
      prompt:'<strong>Compare</strong> the Rupee cost of hedging the USD 500,000 payable using: (i) a Forward Contract, and (ii) a Money Market Hedge.',
      answer:`(i) Forward Contract Hedge:
• Lock in 6-month forward rate of Rs. 309.00/USD:
  Cost in 6 months = USD 500,000 × 309.00 = **Rs. 154,500,000**

(ii) Money Market Hedge (for a USD PAYABLE: Borrow LKR → Convert Spot → Deposit USD):
• Step 1 (USD to deposit today): 500,000 / (1 + 0.02) = **USD 490,196.08**
• Step 2 (LKR to borrow today at Spot 300): 490,196.08 × 300 = **Rs. 147,058,824**
• Step 3 (Repay LKR loan + 6% interest in 6 months):
  147,058,824 × 1.06 = **Rs. 155,882,353**

Comparison: The **Forward Contract** is cheaper by **Rs. 1,382,353** (155,882,353 − 154,500,000).`,
      why:`• Why we deposit USD and borrow LKR: Because we have a future USD *payable* (liability), we create a matching USD *asset* (deposit) today so it grows to USD 500,000 in 6 months.
• Common mistake: Using annual interest rates (4% / 12%) instead of 6-month rates (2% / 6%)!`
    },
    {
      id:'(b)', marks:8,
      prompt:'<strong>Advise</strong> management on the preferred hedge, including non-financial risks and alternative hedging/internal techniques.',
      answer:`• Recommendation: Choose the **Forward Contract** (saves Rs. 1.38m and avoids tying up domestic credit lines).
• Key risks to consider:
  - Order cancellation risk: A forward contract is binding; if the supplier order is cancelled, Lanka Imports faces close-out FX loss.
  - Bank counterparty risk and credit-facility limits.
• Alternatives:
  - **Currency Options (Call on USD):** Protects against Rs. depreciation above a strike rate while allowing upside if Rs. strengthens (at the cost of an upfront premium).
  - **Internal techniques:** Leading (paying early if cash & spot rate are favourable), lagging, or netting against USD export receivables.`,
      why:`• Exam tip: Mentioning why a Forward is binding (unlike an Option) is a high-scoring evaluation point.`
    }
  ]
}],

['M','Responsibility accounting',25,
`<p><strong>Apex Group PLC</strong> has two autonomous divisions:</p>
<ul>
<li><strong>Division A</strong> has capacity to make <strong>10,000 units</strong> per year (variable cost Rs. 60/unit). It currently sells <strong>8,000 units</strong> externally at <strong>Rs. 100/unit</strong>.</li>
<li><strong>Division B</strong> needs <strong>4,000 units</strong> (all or nothing) for a new product and can buy them from an external supplier at <strong>Rs. 95/unit</strong>. Head office has suggested a transfer price of <strong>Rs. 85/unit</strong>.</li>
</ul>`,
`See structured parts (a)-(c).`,
{
  paper:'Practice Paper', section:'Section B', qno:'Practice Q4',
  title:'Apex Group PLC — Transfer Pricing & Divisional Goal Congruence',
  theoryKey:'Responsibility accounting',
  parts:[
    {
      id:'(a)', marks:9,
      prompt:'<strong>Determine</strong> the minimum and maximum acceptable transfer prices for the 4,000 units.',
      answer:`• Minimum Transfer Price (Division A's perspective):
  - Spare capacity = 10,000 − 8,000 = 2,000 units (variable cost only = Rs. 60)
  - External sales displaced = 4,000 − 2,000 = 2,000 units (lost contribution = 100 − 60 = Rs. 40/unit → total Rs. 80,000)
  - Minimum TP per unit = Variable cost + (Lost contribution / Transfer units)
    = 60 + (80,000 / 4,000) = 60 + 20 = **Rs. 80 per unit**

• Maximum Transfer Price (Division B's perspective):
  - External market price = **Rs. 95 per unit**

Acceptable range for goal-congruent transfer: **Rs. 80 to Rs. 95 per unit**.`,
      why:`• Why we include lost contribution: Division A should never be worse off than selling externally. Any price above Rs. 80 compensates A for both variable cost (60) and lost external contribution (20/unit average).`
    },
    {
      id:'(b)', marks:9,
      prompt:'<strong>Calculate</strong> the financial impact of the head office\'s Rs. 85 transfer price on Division A, Division B, and the Group.',
      answer:`• Division A: Gains (85 − 60) × 4,000 − 80,000 lost contribution = 100,000 − 80,000 = **+Rs. 20,000**
• Division B: Saves (95 − 85) × 4,000 = **+Rs. 40,000**
• Group total benefit: 20,000 + 40,000 = **+Rs. 60,000**
  (Check: External purchase cost 4,000 × 95 = 380,000 vs Internal cost 4,000 × 60 + 80,000 = 320,000 → Group saves Rs. 60,000).`,
      why:`• Notice how Rs. 85 sits inside the Rs. 80–95 range, so BOTH divisions gain and the Group saves Rs. 60,000.`
    },
    {
      id:'(c)', marks:7,
      prompt:'<strong>Discuss</strong> the behavioural and performance measurement issues of head-office-imposed transfer prices.',
      answer:`• Erosion of divisional autonomy: Imposed prices undermine decentralisation and demotivate divisional managers evaluated on profit/ROI.
• Distorted performance appraisal: Head office's split (A +20k vs B +40k) is arbitrary and makes B look relatively more profitable than A.
• Better alternatives: Allow **negotiated transfer pricing** within the Rs. 80–95 range, or use **dual pricing** (credit A at market/opportunity cost, charge B at marginal cost) when head office must intervene to protect group profit.`,
      why:`• Key concept: Transfer pricing must balance **goal congruence** (maximising group profit) with **divisional autonomy** and **fair performance evaluation**.`
    }
  ]
}]
);
