// CL-25-1 Corporate Financial Reporting — 15 Full Corporate Level Exam Essays
W.push(
['F','LKAS 36 Impairment',10,
`<p><strong>Kelani Manufacturing PLC (KMP)</strong> operates a cash-generating unit (CGU) whose carrying amounts as at 31 March 2026 are:</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>Asset in CGU</th><th class="num">Carrying amount (Rs. million)</th></tr>
<tr><td>Goodwill</td><td class="num">100</td></tr>
<tr><td>Patent (fair value less costs of disposal = Rs. 190m)</td><td class="num">200</td></tr>
<tr><td>Plant and machinery</td><td class="num">400</td></tr>
<tr><td>Factory buildings</td><td class="num">500</td></tr>
<tr><th>Total CGU carrying amount</th><th class="num">1,200</th></tr>
</table></div>
<p>Due to a competitor's new technology, KMP tested the CGU for impairment on 31 March 2026. Value in use is estimated at <strong>Rs. 900 million</strong>, and fair value less costs of disposal of the entire CGU is <strong>Rs. 860 million</strong>. No individual recoverable amounts are determinable for plant or buildings.</p>`,
`See structured parts (a)-(c).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q01',
  title:'Kelani Manufacturing PLC — LKAS 36 CGU Impairment Allocation & Reversal',
  theoryKey:'LKAS 36 Impairment',
  parts:[
    {
      id:'(a)', marks:3,
      prompt:'<strong>Determine</strong> the recoverable amount of the CGU and the total impairment loss as at 31 March 2026.',
      answer:`• Recoverable amount = higher of Fair Value Less Costs of Disposal (Rs. 860m) and Value in Use (Rs. 900m) = **Rs. 900 million**.
• Total impairment loss = Carrying amount (Rs. 1,200m) − Recoverable amount (Rs. 900m) = **Rs. 300 million**.`,
      why:`• Why the higher of the two: A rational business would choose whichever option (sell or keep using) yields more value.`
    },
    {
      id:'(b)', marks:5,
      prompt:'<strong>Allocate</strong> the impairment loss across the assets of the CGU in accordance with LKAS 36 and state the revised carrying amounts.',
      answer:`1. First, write off Goodwill in full: Rs. 100m → Goodwill becomes **Rs. 0**.
2. Remaining impairment loss to allocate = 300m − 100m = **Rs. 200m** across other non-current assets (total CA = 200 + 400 + 500 = 1,100m) pro-rata:
   • Patent: (200/1,100) × 200 = 36.36m → would drop to 163.64m, BUT LKAS 36 prohibits reducing an asset below its individual recoverable amount (**Rs. 190m**)!
   • Maximum impairment on Patent = 200 − 190 = **Rs. 10m** → Patent = **Rs. 190m**.
3. Re-allocate remaining loss (200 − 10 = **Rs. 190m**) pro-rata between Plant (400) and Buildings (500) (ratio 4:5):
   • Plant: (400/900) × 190 = **Rs. 84.44m** → Revised CA = 400 − 84.44 = **Rs. 315.56m**
   • Buildings: (500/900) × 190 = **Rs. 105.56m** → Revised CA = 500 − 105.56 = **Rs. 394.44m**
(Check: 0 + 190 + 315.56 + 394.44 = Rs. 900.00m)`,
      why:`• Critical LKAS 36 floor rule: Never write an asset down below the highest of its FVLCD, value in use, or zero. Here, the Patent floor (Rs. 190m) forces the unallocated Rs. 26.36m onto Plant and Buildings!`
    },
    {
      id:'(c)', marks:2,
      prompt:'<strong>Explain</strong> the rules for reversing impairment losses in future periods if market conditions recover.',
      answer:`• **Goodwill:** An impairment loss recognised for goodwill **must NEVER be reversed** in a subsequent period (LKAS 36 prohibits this to prevent recognising internally generated goodwill).
• **Other assets (Patent, Plant, Buildings):** May be reversed in P&L (or OCI if revalued) if estimates used to determine recoverable amount change, **capped at** the carrying amount that would have existed (net of depreciation/amortisation) had no impairment loss been recognised.`,
      why:`• Common mistake: Reversing goodwill impairment when the CGU recovers, or reversing plant above its depreciated historical cost.`
    }
  ]
}],

['F','SLFRS 16 Leases',10,
`<p><strong>Serendib Logistics PLC (SLP)</strong> entered into a 3-year lease of a delivery truck on <strong>1 April 2025</strong>. Terms:</p>
<ul>
<li>Annual lease payments: <strong>Rs. 10 million</strong> payable in arrears on 31 March each year (3 payments).</li>
<li>SLP incurred <strong>Rs. 1.2 million</strong> in initial direct legal/brokerage fees and expects to incur <strong>Rs. 1.5 million</strong> (present value = <strong>Rs. 1.13 million</strong>) at the end of Year 3 to restore the truck to original condition.</li>
<li>Interest rate implicit in the lease: <strong>10% p.a.</strong> (3-year annuity factor at 10% = <strong>2.4869</strong>). Straight-line depreciation over 3 years.</li>
</ul>`,
`See structured parts (a)-(c).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q02',
  title:'Serendib Logistics PLC — SLFRS 16 Lessee Initial & Subsequent Measurement',
  theoryKey:'SLFRS 16 Leases',
  parts:[
    {
      id:'(a)', marks:4,
      prompt:'<strong>Calculate</strong> the initial Lease Liability and Right-of-Use (ROU) Asset as at 1 April 2025.',
      answer:`• Initial Lease Liability = PV of future lease payments = Rs. 10m × 2.4869 = **Rs. 24.87 million**
• Initial Right-of-Use Asset:
  - Initial lease liability: Rs. 24.87m
  - Initial direct costs: Rs. 1.20m
  - PV of restoration/dismantling provision: Rs. 1.13m
  Total ROU Asset = **Rs. 27.20 million**`,
      why:`• Why initial direct costs & restoration PV go into the ROU Asset (not Lease Liability): They are not owed to the lessor—only unpaid lease payments belong in the Lease Liability.`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Prepare</strong> the lease liability schedule and show all Profit or Loss and SOFP amounts for the year ended 31 March 2026.',
      answer:`1. Lease Liability Schedule (Year 1):
• Opening (1 Apr 2025): Rs. 24.87m
• Finance cost (10% × 24.87): +Rs. 2.49m
• Less Payment (31 Mar 2026): −Rs. 10.00m
• Closing Lease Liability (31 Mar 2026): **Rs. 17.36 million**
  (Split: Year 2 interest = 1.74m, so principal repaid in Y2 = 10 − 1.74 = 8.26m current liability; 9.10m non-current).

2. Profit or Loss (FY 2025/26):
• Depreciation of ROU Asset: 27.20 / 3 = **Rs. 9.07 million**
• Lease finance cost: **Rs. 2.49 million**
• Unwinding of restoration provision (10% × 1.13): **Rs. 0.11 million**

3. SOFP (31 March 2026):
• ROU Asset carrying amount: 27.20 − 9.07 = **Rs. 18.13 million**
• Lease Liability: **Rs. 17.36 million** | Restoration Provision: 1.13 + 0.11 = **Rs. 1.24 million**.`,
      why:`• Common mistake: Computing interest on (24.87 − 10.00) when payments are in ARREARS! In arrears, interest accrues on the opening balance BEFORE the year-end payment.`
    },
    {
      id:'(c)', marks:2,
      prompt:'<strong>Explain</strong> how SLP would account for the lease if it were a 10-month short-term lease instead.',
      answer:`Under SLFRS 16's recognition exemption, for a **short-term lease** (lease term ≤ 12 months with no purchase option), SLP may elect (by class of underlying asset) NOT to recognise an ROU asset and lease liability, and instead expense the lease payments on a **straight-line basis** (or another systematic basis) over the 10-month lease term.`,
      why:`• Trap: A lease with a purchase option NEVER qualifies as a short-term lease, even if the initial term is under 12 months.`
    }
  ]
}],

['F','LKAS 12 Income taxes',10,
`<p><strong>Lanka Precision PLC</strong> has the following balances as at 31 March 2026 (corporate tax rate = <strong>30%</strong>):</p>
<ol>
<li><strong>Property, plant &amp; equipment:</strong> Carrying amount Rs. 450m (includes a Rs. 90m land revaluation gain recognised in OCI this year). Tax written-down value (tax base) = Rs. 280m.</li>
<li><strong>Provision for legal claim:</strong> Rs. 40m recognised in P&amp;L; deductible for tax only when cash is paid.</li>
<li><strong>Unused tax losses:</strong> Rs. 60m carried forward. Management has convincing evidence of future taxable profits of Rs. 45m against which these losses can be utilised.</li>
</ol>
<p>Opening net deferred tax liability at 1 April 2025 was <strong>Rs. 18 million</strong>.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q03',
  title:'Lanka Precision PLC — LKAS 12 Deferred Tax, Revaluation & Tax Losses',
  theoryKey:'LKAS 12 Income taxes',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the closing deferred tax asset/liability as at 31 March 2026 and the deferred tax expense/credit to be recognised in Profit or Loss and OCI.',
      answer:`1. Temporary Differences & Deferred Tax at 31 March 2026 (30%):
• PPE: CA 450m − TB 280m = 170m taxable TD → DTL = 170 × 30% = **Rs. 51.0m**
  (Of which OCI revaluation = 90m × 30% = **Rs. 27.0m DTL** charged to OCI).
• Legal provision: CA (40m) − TB 0 = 40m deductible TD → DTA = 40 × 30% = **Rs. 12.0m**
• Unused tax losses: Recognise ONLY to the extent future taxable profit is probable (Rs. 45m, not Rs. 60m!) → DTA = 45 × 30% = **Rs. 13.5m**

2. Net Closing DTL = 51.0 − 12.0 − 13.5 = **Rs. 25.5 million**

3. Movement & P&L / OCI split:
• Total increase in Net DTL = 25.5 − 18.0 = Rs. 7.5m
• Charged to **OCI** (on land revaluation): **Rs. 27.0m** expense (reduces OCI revaluation surplus)
• Credited to **Profit or Loss** (balancing figure): 27.0 − 7.5 = **Rs. 19.5m** deferred tax credit (income).`,
      why:`• Why Rs. 27m goes to OCI: LKAS 12 requires deferred tax to follow the underlying transaction—if a revaluation gain goes to OCI, its deferred tax goes to OCI too!
• Common mistake: Recognising DTA on all Rs. 60m of tax losses when only Rs. 45m of future taxable profit is probable.`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Explain</strong> why the legal provision creates a deferred tax asset even though the liability is not yet tax-deductible.',
      answer:`Because the Rs. 40m expense has already reduced accounting profit this year, but will only reduce taxable profit in a future period when paid. Its tax base is zero (carrying amount 40m − future deductible amount 40m = 0), creating a **deductible temporary difference** that will save Rs. 12m (30% × 40m) of future tax.`,
      why:`• Rule of thumb: Liability CA > Liability TB = Deductible temporary difference = Deferred Tax Asset.`
    }
  ]
}],

['F','LKAS 16 PPE',10,
`<p><strong>Ceylon Air Charter PLC</strong> acquired an aircraft on <strong>1 April 2023</strong> for <strong>Rs. 600 million</strong>, comprising: Airframe (Rs. 400m, useful life 20 years), Engines (Rs. 150m, useful life 10 years), and Cabin interior (Rs. 50m, useful life 5 years). On <strong>1 April 2025</strong>, a mandatory safety overhaul of the engines cost <strong>Rs. 32 million</strong> (the previous overhaul component embedded in the engines' original cost was estimated at Rs. 24 million, depreciated over 2 years).</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q04',
  title:'Ceylon Air Charter PLC — LKAS 16 Componentisation & Major Overhaul',
  theoryKey:'LKAS 16 PPE',
  parts:[
    {
      id:'(a)', marks:6,
      prompt:'<strong>Calculate</strong> the carrying amount of the aircraft as at 31 March 2026 (including the 1 April 2025 overhaul).',
      answer:`1. Carrying amounts at 1 April 2025 (after 2 years depreciation: FY23/24 & FY24/25):
• Airframe: 400 − (400/20 × 2) = 400 − 40 = Rs. 360.0m
• Engines (excluding overhaul): (150 − 24) = 126m − (126/10 × 2 = 25.2m) = Rs. 100.8m
• Old overhaul (2-yr life): 24 − 24 = Rs. 0m (fully depreciated & derecognised)
• Cabin: 50 − (50/5 × 2) = 50 − 20 = Rs. 30.0m

2. Capitalise new engine overhaul on 1 April 2025: +Rs. 32.0m (depreciated over 2 years until next overhaul).

3. Year 3 Depreciation (FY 2025/26):
• Airframe: 400 / 20 = Rs. 20.0m → Closing = 360 − 20 = Rs. 340.0m
• Engines: 126 / 10 = Rs. 12.6m → Closing = 100.8 − 12.6 = Rs. 88.2m
• New Overhaul: 32 / 2 = Rs. 16.0m → Closing = 32 − 16 = Rs. 16.0m
• Cabin: 50 / 5 = Rs. 10.0m → Closing = 30 − 10 = Rs. 20.0m

Total Depreciation (FY 25/26) = Rs. 58.6m | Total Carrying Amount (31 Mar 2026) = **Rs. 464.2 million**.`,
      why:`• Why we separate the overhaul component: LKAS 16 requires major inspection/overhaul costs to be capitalised as a separate component and any remaining carrying amount of the previous overhaul derecognised.`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Distinguish</strong> between day-to-day servicing costs and major inspection/overhaul costs under LKAS 16.',
      answer:`• Day-to-day servicing (routine repairs, oil changes, minor parts): Expensed in **profit or loss** as incurred because they maintain rather than enhance/replace a distinct component's future economic benefits.
• Major inspections/overhauls: Required as a condition of continuing to operate the asset (e.g., aircraft safety checks). Capitalised into PPE if recognition criteria are met, depreciated over the period until the next inspection, and any unamortised balance of the prior inspection is derecognised.`,
      why:`• Exam tip: Even if the physical overhaul replaces no parts, mandatory periodic inspections are capitalised as a separate component.`
    }
  ]
}],

['F','LKAS 23 Borrowing costs',10,
`<p><strong>Harbourfront Developers PLC</strong> commenced constructing a new warehouse (a qualifying asset) on <strong>1 April 2025</strong>, incurring expenditure of Rs. 200m evenly throughout the year. Financing:</p>
<ul>
<li>Specific 12% bank loan of <strong>Rs. 120 million</strong> drawn on 1 April 2025 (unused funds earned <strong>Rs. 2.5 million</strong> temporary investment income).</li>
<li>General borrowings: 10% Debenture of Rs. 200m and 14% Term Loan of Rs. 100m.</li>
</ul>
<p>Construction was suspended for <strong>2 months</strong> (Aug–Sep 2025) due to a nationwide port &amp; labour strike.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q05',
  title:'Harbourfront Developers PLC — LKAS 23 Specific & General Borrowing Costs',
  theoryKey:'LKAS 23 Borrowing costs',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the borrowing costs to be capitalised and expensed for the year ended 31 March 2026.',
      answer:`1. Active capitalisation period: 12 months − 2 months strike suspension = **10 months**.
(Why: A labour strike is NOT a necessary technical/administrative delay—capitalisation must be suspended!).

2. Specific Borrowing (Rs. 120m at 12%):
• 10 months interest: 120m × 12% × 10/12 = Rs. 12.00m
• Less temporary investment income earned during active period (assume Rs. 2.50m; if earned during suspension it goes to P&L, here deduct Rs. 2.50m):
  Capitalised specific cost = 12.00 − 2.50 = **Rs. 9.50m**
• Strike period interest (2 months): 120m × 12% × 2/12 = Rs. 2.40m → **Expensed in P&L**.

3. General Borrowings Capitalisation Rate:
• Weighted avg rate = [(200 × 10%) + (100 × 14%)] / (200 + 100) = (20 + 14) / 300 = **11.33%**
• Average accumulated expenditure = Rs. 200m / 2 = Rs. 100m; wait—since Rs. 100m avg expenditure < Rs. 120m specific loan, **Rs. 0** of general borrowings are needed! (If total expenditure Rs. 200m exceeded Rs. 120m at year-end, excess is Rs. 80m; using average excess or nil—state assumption clearly).
Total Borrowing Costs Capitalised = **Rs. 9.50 million** (using average expenditure Rs. 100m < Rs. 120m).`,
      why:`• Key LKAS 23 rules: (1) Suspend capitalisation during extended abnormal interruptions (strikes); (2) Deduct temporary investment income on specific borrowings ONLY; (3) Use weighted average rate for general borrowings.`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Explain</strong> when borrowing-cost capitalisation must commence, suspend, and cease under LKAS 23.',
      answer:`• **Commence:** When ALL three conditions are met: (1) expenditures are incurred, (2) borrowing costs are incurred, and (3) activities necessary to prepare the asset are in progress.
• **Suspend:** During extended periods in which active development is interrupted (e.g., strikes), unless the delay is a necessary part of the process (e.g., concrete curing or predictable monsoon).
• **Cease:** When substantially all activities necessary to prepare the qualifying asset for its intended use or sale are complete.`,
      why:`• Common mistake: Suspending capitalisation for normal technical delays (like concrete curing)—only *abnormal/extended* interruptions suspend capitalisation.`
    }
  ]
}],

['F','LKAS 38 Intangibles',10,
`<p><strong>BioMed Lanka PLC</strong> incurred the following during the year ended 31 March 2026:</p>
<ol>
<li><strong>Drug Alpha:</strong> Rs. 25m spent on early laboratory screening (Apr–Sep 2025), and Rs. 40m spent from 1 Oct 2025 after technical feasibility, regulatory approval path, and commercial viability were demonstrated.</li>
<li><strong>Acquired Brand:</strong> Paid Rs. 80m to acquire a well-known herbal brand with an indefinite useful life. Management also spent Rs. 15m on advertising to build an internally generated customer list.</li>
</ol>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q06',
  title:'BioMed Lanka PLC — LKAS 38 Research, Development & Brands',
  theoryKey:'LKAS 38 Intangibles',
  parts:[
    {
      id:'(a)', marks:6,
      prompt:'<strong>Determine</strong> the accounting treatment of each expenditure under LKAS 38 Intangible Assets.',
      answer:`1. Drug Alpha:
• Rs. 25m (Apr–Sep 2025): **Research phase** → Expense immediately in **profit or loss** (Rs. 25m). Even after feasibility is proved on 1 Oct, previously expensed research costs can **never be reinstated**.
• Rs. 40m (from 1 Oct 2025): **Development phase** (all 6 PIRATE criteria met) → **Capitalise** as an intangible asset (Rs. 40m) and amortise once commercial production begins.

2. Acquired Brand (Rs. 80m):
• Separately acquired intangible asset → **Capitalise at cost (Rs. 80m)**. Because its useful life is **indefinite**, do **NOT amortise**; instead test for impairment **annually** (and whenever impairment indicators exist).

3. Internally Generated Customer List (Rs. 15m):
• LKAS 38 explicitly **prohibits** recognising internally generated brands, mastheads, customer lists, and advertising costs → **Expense Rs. 15m in profit or loss**.`,
      why:`• Classic trap: Reinstating earlier research costs (Rs. 25m) once a project reaches development—LKAS 38 strictly forbids this!`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>State</strong> four (04) of the six criteria required to capitalise development expenditure under LKAS 38.',
      answer:`The entity must demonstrate ALL six (PIRATE):
1. **P**robable future economic benefits (market existence or internal usefulness).
2. **I**ntention to complete the intangible asset and use or sell it.
3. **R**esources (adequate technical, financial, and other) available to complete it.
4. **A**bility to use or sell the intangible asset.
5. **T**echnical feasibility of completing the asset.
6. **E**xpenditure attributable to the asset during development can be measured reliably.`,
      why:`• Mnemonic: **PIRATE** makes it easy to recall all six mandatory LKAS 38 development criteria under exam pressure.`
    }
  ]
}],

['F','SLFRS 5 Held for sale',10,
`<p><strong>Metro Retail PLC</strong> committed to a formal plan on <strong>1 January 2026</strong> to sell a regional warehouse (carrying amount on 1 April 2025: Rs. 100m; remaining life 10 years, straight-line). An active buyer search began immediately at a realistic market price, with sale expected by September 2026. At 1 January 2026, fair value was <strong>Rs. 88 million</strong> and costs to sell were <strong>Rs. 3 million</strong>. At 31 March 2026, fair value fell to <strong>Rs. 82 million</strong> (costs to sell Rs. 3 million).</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q07',
  title:'Metro Retail PLC — SLFRS 5 Non-Current Assets Held for Sale',
  theoryKey:'SLFRS 5 Held for sale',
  parts:[
    {
      id:'(a)', marks:6,
      prompt:'<strong>Calculate</strong> the depreciation, impairment losses, and carrying amount of the warehouse for the year ended 31 March 2026.',
      answer:`1. Depreciation up to classification (9 months: 1 Apr – 31 Dec 2025):
• 100m / 10 yrs × 9/12 = **Rs. 7.5m** → Carrying amount at 1 Jan 2026 = **Rs. 92.5m**.

2. Measurement on classification (1 January 2026):
• Fair value less costs to sell (FVLCS) = 88 − 3 = **Rs. 85.0m**
• Lower of CA (92.5m) and FVLCS (85.0m) = **Rs. 85.0m**
• Impairment loss on classification = 92.5 − 85.0 = **Rs. 7.5m** (recognised in P&L).
• **Cease depreciation** from 1 January 2026!

3. Remeasurement at 31 March 2026:
• New FVLCS = 82 − 3 = **Rs. 79.0m**
• Further impairment loss = 85.0 − 79.0 = **Rs. 6.0m** (in P&L).
• Closing carrying amount (Current Asset — Held for Sale) = **Rs. 79.0 million**.`,
      why:`• Key SLFRS 5 rules: (1) Depreciate right up to the classification date, then STOP depreciation; (2) Present separately as a Current Asset (not PPE).`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Explain</strong> the criteria that must be met for an asset to be classified as Held for Sale under SLFRS 5.',
      answer:`1. Available for **immediate sale** in its present condition (subject only to usual/customary terms).
2. Sale must be **highly probable**:
   - Appropriate level of management committed to a plan to sell;
   - Active programme to locate a buyer initiated;
   - Marketed at a price reasonable in relation to current fair value;
   - Sale expected to complete within **one year** from classification;
   - Unlikely that significant changes to the plan will be made or the plan withdrawn.`,
      why:`• Trap: Merely intending to sell or planning to abandon/scrap an asset does NOT qualify for Held for Sale!`
    }
  ]
}],

['F','SLFRS 2 Share-based payment',10,
`<p>On <strong>1 April 2024</strong>, <strong>Lanka FinTech PLC</strong> granted <strong>1,000 share options</strong> each to <strong>50 senior managers</strong>, conditional on remaining employed for <strong>3 years</strong> (to 31 March 2027). Fair value per option: Rs. 120 at grant date (1 Apr 2024), Rs. 135 at 31 Mar 2025, and Rs. 140 at 31 Mar 2026. Actual and expected leavers: Year 1 (3 left, 7 more expected); Year 2 (4 more left, 3 more expected in Year 3).</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q08',
  title:'Lanka FinTech PLC — SLFRS 2 Equity-Settled Share-Based Payment',
  theoryKey:'SLFRS 2 Share-based payment',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the employee benefit expense and equity reserve balance for Year 1 (2024/25) and Year 2 (2025/26).',
      answer:`Always use **grant-date fair value (Rs. 120)** for equity-settled awards!

• Year 1 (ended 31 March 2025):
  - Expected vesting managers = 50 − 3 − 7 = 40 managers
  - Cumulative equity reserve = 40 × 1,000 × Rs. 120 × (1/3) = **Rs. 1,600,000**
  - Year 1 Expense (Dr Staff Cost, Cr Equity) = **Rs. 1,600,000**

• Year 2 (ended 31 March 2026):
  - Expected vesting managers = 50 − 3 − 4 − 3 = 40 managers
  - Cumulative equity reserve = 40 × 1,000 × Rs. 120 × (2/3) = **Rs. 3,200,000**
  - Year 2 Expense = 3,200,000 − 1,600,000 = **Rs. 1,600,000**`,
      why:`• Critical trap: Ignore the Rs. 135 and Rs. 140 fair values! Only CASH-settled share appreciation rights (SARs) are remeasured at each reporting date; EQUITY-settled awards stay locked at grant-date FV (Rs. 120).`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Explain</strong> how the accounting would differ if the award were settled in cash (Share Appreciation Rights) instead of shares.',
      answer:`For **cash-settled** awards (SARs):
• Recognise a **liability** (not equity).
• Remeasure the fair value of the liability at **each reporting date** (using Rs. 135 in Year 1 and Rs. 140 in Year 2) and at settlement date, with all changes recognised in **profit or loss**.`,
      why:`• Why the difference: Cash-settled awards create a financial obligation whose ultimate cash outflow depends on the share price at settlement.`
    }
  ]
}],

['F','LKAS 19 Employee benefits',10,
`<p><strong>Ceylon Tea Estates PLC</strong> operates a defined benefit pension plan. Data for the year ended 31 March 2026 (Rs. million): Opening PV of obligation = <strong>200</strong>; Opening FV of plan assets = <strong>180</strong>; Current service cost = <strong>25</strong>; Benefits paid = <strong>18</strong>; Contributions paid = <strong>22</strong>; Discount rate = <strong>10%</strong>. At 31 March 2026, Closing PV of obligation = <strong>235</strong> and Closing FV of plan assets = <strong>205</strong>.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q09',
  title:'Ceylon Tea Estates PLC — LKAS 19 Defined Benefit Pension Plan',
  theoryKey:'LKAS 19 Employee benefits',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the net defined benefit liability at 31 March 2026, the Profit or Loss charge, and the Remeasurement (OCI) for the year.',
      answer:`1. Opening Net Defined Benefit Liability = 200 − 180 = **Rs. 20.0m**
   Closing Net Defined Benefit Liability = 235 − 205 = **Rs. 30.0m**

2. Profit or Loss Charge (FY 2025/26):
• Current service cost: Rs. 25.0m
• Net interest cost (10% × Opening Net Liability 20m): **Rs. 2.0m** (Interest cost 20m − Interest income 18m)
Total P&L Expense = **Rs. 27.0 million**

3. Remeasurement in OCI (balancing figure / component check):
• Expected obligation = 200 + 25 + 20 − 18 = 227m vs Actual 235m → Actuarial loss = **8.0m**
• Expected assets = 180 + 18 + 22 − 18 = 202m vs Actual 205m → Return gain = **3.0m**
• Net Remeasurement Loss in **OCI** = 8.0 − 3.0 = **Rs. 5.0 million loss**.
(Check: Opening 20 + P&L 27 − Contributions 22 + OCI Loss 5 = Closing **30.0m**!).`,
      why:`• Key LKAS 19 rule: Benefits paid (18m) reduce BOTH obligation and plan assets equally, so they have zero effect on the net liability.`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Explain</strong> why remeasurement gains and losses are recognised in OCI rather than Profit or Loss.',
      answer:`Remeasurements arise from changes in actuarial assumptions (mortality, discount rates, salary growth) and differences between expected and actual investment returns. Recognising these volatile long-term fluctuations in **OCI** (never reclassified/recycled to P&L) prevents distorting core operating profit.`,
      why:`• Remember: Defined benefit remeasurements in OCI are **never recycled** to P&L.`
    }
  ]
}],

['F','LKAS 21 Foreign currency',10,
`<p><strong>Colombo Apparel PLC</strong> (functional currency: LKR) imported machinery on <strong>1 October 2025</strong> for <strong>USD 100,000</strong> on credit, and paid the supplier on <strong>15 December 2025</strong>. Also on <strong>1 January 2026</strong>, it borrowed <strong>USD 200,000</strong> (interest-free for 1 year, repayable 31 December 2026). Exchange rates (LKR per 1 USD): 1 Oct 2025 = <strong>300</strong>; 15 Dec 2025 = <strong>305</strong>; 1 Jan 2026 = <strong>308</strong>; 31 Mar 2026 = <strong>315</strong>.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q10',
  title:'Colombo Apparel PLC — LKAS 21 Foreign Currency Transactions & Retranslation',
  theoryKey:'LKAS 21 Foreign currency',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Show</strong> the accounting entries and exchange differences in Profit or Loss and SOFP for the year ended 31 March 2026.',
      answer:`1. Machinery Purchase & Settlement:
• 1 Oct 2025: Dr Machinery Rs. 30,000,000 / Cr Trade Payable Rs. 30,000,000 (100k × 300).
  (Machinery is a **non-monetary** item at historical cost — NEVER retranslated!).
• 15 Dec 2025 settlement: Cash paid = 100k × 305 = Rs. 30,500,000 → **Exchange loss = Rs. 500,000** in P&L.

2. Foreign Currency Loan (USD 200,000):
• 1 Jan 2026: Dr Cash Rs. 61,600,000 / Cr Loan Payable Rs. 61,600,000 (200k × 308).
• 31 Mar 2026 (year-end): Loan is a **monetary liability** → retranslate at closing rate (315):
  Closing Loan = 200k × 315 = **Rs. 63,000,000**
  **Unrealised exchange loss = 63.0m − 61.6m = Rs. 1,400,000** in P&L.

Total FX loss in P&L = 500,000 + 1,400,000 = **Rs. 1,900,000**.`,
      why:`• Key rule: Retranslate **monetary** items (cash, receivables, payables, loans) at closing rate; NEVER retranslate **non-monetary** historical-cost items (PPE, inventory).`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Distinguish</strong> between monetary and non-monetary items under LKAS 21 with examples.',
      answer:`• **Monetary items:** Units of currency held and assets/liabilities to be received or paid in a fixed or determinable number of units of currency (e.g., cash, trade receivables, trade payables, bank loans).
• **Non-monetary items:** Absence of a right to receive or obligation to deliver a fixed/determinable amount of currency (e.g., PPE, inventory, goodwill, prepayments, share capital).`,
      why:`• Exam tip: Prepayments are non-monetary (you receive goods/services, not cash), so they are NOT retranslated.`
    }
  ]
}],

['F','LKAS 28 Associates',10,
`<p>On <strong>1 April 2025</strong>, <strong>Kandy Group PLC</strong> acquired <strong>30%</strong> of <strong>Hillside Estates Ltd</strong> for <strong>Rs. 300 million</strong>, gaining significant influence. At that date, Hillside's net assets were Rs. 800m, except plant had a fair value Rs. 100m above carrying amount (remaining life 5 years). For the year ended 31 March 2026, Hillside earned profit after tax of <strong>Rs. 120 million</strong> and paid dividends of <strong>Rs. 40 million</strong>. During the year, Kandy sold goods to Hillside for Rs. 50m (20% mark-up on cost); 60% remain in Hillside's closing inventory.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q11',
  title:'Kandy Group PLC — LKAS 28 Equity Method, FV Uplift & Associate PURP',
  theoryKey:'LKAS 28 Associates',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Calculate</strong> the carrying amount of Investment in Associate as at 31 March 2026 and the share of profit in Consolidated P&L.',
      answer:`1. Goodwill included in Investment (memo only):
• Cost 300m − 30% × (800 + 100) = 300 − 270 = Rs. 30m (not shown separately).

2. Adjusted Associate Profit:
• Reported profit: Rs. 120.0m
• Less extra depreciation on plant FV uplift (100m / 5 yrs): (Rs. 20.0m)
• Adjusted profit = Rs. 100.0m → Kandy's 30% share = **Rs. 30.0m**

3. Unrealised Profit (PURP) on downstream sale (Kandy → Hillside):
• Total profit = 50 × 20/120 = 8.33m; Unsold 60% = 5.00m
• Group share of PURP (30% × 5.00m) = **Rs. 1.50m**
• Net Share of Profit of Associate in P&L = 30.0 − 1.50 = **Rs. 28.50 million**

4. Carrying Amount of Investment in Associate (31 March 2026):
• Cost: Rs. 300.00m
• Plus Share of Profit (net of PURP): +Rs. 28.50m
• Less Dividends received (30% × 40m): −Rs. 12.00m
Closing Investment in Associate = **Rs. 316.50 million**.`,
      why:`• Critical LKAS 28 rule: Unlike a subsidiary (100% PURP eliminated), for an associate you eliminate ONLY the investor's share (30%) of unrealised profit!`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Explain</strong> why an associate\'s assets and liabilities are not added line-by-line in the consolidated SOFP.',
      answer:`Significant influence (typically 20%–50% voting power) gives the investor power to participate in financial and operating policy decisions, NOT **control** (SLFRS 10). Therefore, line-by-line consolidation would overstate group assets, liabilities, and revenues that the parent does not control.`,
      why:`• Key distinction: Control = consolidate line-by-line; Significant influence = equity method (single line).`
    }
  ]
}],

['F','LKAS 33 EPS',10,
`<p><strong>Galle Maritime PLC</strong> had <strong>10,000,000 ordinary shares</strong> in issue on 1 April 2025. Profit after tax for the year ended 31 March 2026 was <strong>Rs. 60 million</strong> (no preference dividends). On <strong>1 October 2025</strong>, Galle made a <strong>1-for-5 bonus issue</strong>. Galle also had <strong>Rs. 50 million of 8% convertible bonds</strong> in issue all year (each Rs. 1,000 bond converts into 40 ordinary shares after the bonus issue; tax rate = <strong>30%</strong>).</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q12',
  title:'Galle Maritime PLC — LKAS 33 Basic & Diluted EPS',
  theoryKey:'LKAS 33 EPS',
  parts:[
    {
      id:'(a)', marks:4,
      prompt:'<strong>Calculate</strong> Basic EPS for the year ended 31 March 2026.',
      answer:`• Bonus shares bring NO new cash, so they are treated as having been in issue for the ENTIRE year (and all prior comparative periods restated).
• Weighted average shares = 10,000,000 × (6/5) = **12,000,000 shares**
• Basic EPS = Rs. 60,000,000 / 12,000,000 = **Rs. 5.00 per share**.`,
      why:`• Common mistake: Time-apportioning a bonus issue (6/12)! Only share issues for *cash* (full market price or rights issue) are time-apportioned.`
    },
    {
      id:'(b)', marks:6,
      prompt:'<strong>Calculate</strong> Diluted EPS for the year ended 31 March 2026.',
      answer:`1. Incremental Earnings if converted (after-tax interest saved):
• Interest = 50,000,000 × 8% = Rs. 4,000,000
• After-tax interest saved = 4,000,000 × (1 − 0.30) = **Rs. 2,800,000**

2. Incremental Shares on conversion:
• (50,000,000 / 1,000) × 40 = **2,000,000 shares**

3. Dilutive test: Incremental EPS = 2,800,000 / 2,000,000 = **Rs. 1.40** < Basic EPS (Rs. 5.00) → **Dilutive!**

4. Diluted EPS = (60,000,000 + 2,800,000) / (12,000,000 + 2,000,000) = 62,800,000 / 14,000,000 = **Rs. 4.49 per share**.`,
      why:`• Why we test for dilution first: If incremental EPS exceeded Basic EPS (> Rs. 5.00), the bonds would be **anti-dilutive** and must be excluded.`
    }
  ]
}],

['F','LKAS 40 Investment property',10,
`<p><strong>Colombo Skyline PLC</strong> owns an office building previously used as its head office (carried under LKAS 16 cost model: cost Rs. 300m, accumulated depreciation Rs. 60m at 31 March 2026). On <strong>31 March 2026</strong>, Skyline relocated and leased the entire building to an external tenant under an operating lease. Fair value on 31 March 2026 was <strong>Rs. 340 million</strong>. Skyline uses the <strong>fair value model</strong> for investment property.</p>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q13',
  title:'Colombo Skyline PLC — LKAS 40 Change in Use & Fair Value Model',
  theoryKey:'LKAS 40 Investment property',
  parts:[
    {
      id:'(a)', marks:6,
      prompt:'<strong>Explain</strong> and quantify the accounting treatment on transferring the building from PPE to Investment Property on 31 March 2026.',
      answer:`1. Carrying amount under LKAS 16 at transfer date = 300 − 60 = **Rs. 240 million**.
2. Transfer to Investment Property (FV model) under **LKAS 40**:
   - The building is remeasured to fair value (**Rs. 340 million**) at the date of change in use.
   - Because it was previously owner-occupied (LKAS 16), the **Rs. 100 million** uplift (340 − 240) is treated like an LKAS 16 revaluation and recognised in **Other Comprehensive Income (OCI)** and Revaluation Surplus (NOT P&L!).
3. Subsequent measurement: Stop depreciation; future fair value changes after 31 March 2026 go directly to **profit or loss**.`,
      why:`• Crucial LKAS 40 distinction: Fair value gains *during* investment property ownership go to P&L, but the initial uplift *at transfer from owner-occupied PPE* goes to OCI!`
    },
    {
      id:'(b)', marks:4,
      prompt:'<strong>Contrast</strong> the fair value model under LKAS 40 with the revaluation model under LKAS 16.',
      answer:`• **LKAS 40 Fair Value Model:** Fair value changes go to **Profit or Loss**; **no depreciation** is charged.
• **LKAS 16 Revaluation Model:** Revaluation gains go to **OCI** (Revaluation Surplus); **depreciation continues** to be charged on the revalued amount.`,
      why:`• Exam tip: Never charge depreciation on Investment Property held under the Fair Value model.`
    }
  ]
}],

['F','SLFRS 8 Segments',10,
`<p><strong>Diversified Lanka PLC</strong> has four operating segments reviewed by the Chief Operating Decision Maker (CODM). Data (Rs. million):</p>
<div class="tbl-wrap"><table class="etbl">
<tr><th>Segment</th><th class="num">External rev</th><th class="num">Inter-seg rev</th><th class="num">Profit/(loss)</th><th class="num">Assets</th></tr>
<tr><td>Tea</td><td class="num">400</td><td class="num">50</td><td class="num">60</td><td class="num">500</td></tr>
<tr><td>Logistics</td><td class="num">250</td><td class="num">100</td><td class="num">30</td><td class="num">350</td></tr>
<tr><td>IT Services</td><td class="num">60</td><td class="num">10</td><td class="num">(15)</td><td class="num">80</td></tr>
<tr><td>Tourism</td><td class="num">40</td><td class="num">0</td><td class="num">5</td><td class="num">70</td></tr>
<tr><th>Total</th><th class="num">750</th><th class="num">160</th><th class="num">80</th><th class="num">1,000</th></tr>
</table></div>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q14',
  title:'Diversified Lanka PLC — SLFRS 8 Operating Segment Thresholds',
  theoryKey:'SLFRS 8 Segments',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Determine</strong> which segments are reportable under SLFRS 8\'s 10% quantitative tests and the 75% external revenue test.',
      answer:`1. 10% Revenue Test (Combined internal + external revenue = 750 + 160 = 910m → 10% = **91m**):
   • Tea (450m ≥ 91m) ✅ | Logistics (350m ≥ 91m) ✅ | IT (70m) ❌ | Tourism (40m) ❌

2. 10% Profit/Loss Test (Greater of total profits [60+30+5 = 95m] or total losses [15m] → 10% of 95m = **9.5m**):
   • Tea (60 ≥ 9.5) ✅ | Logistics (30 ≥ 9.5) ✅ | IT (|-15| = 15 ≥ 9.5) ✅ | Tourism (5) ❌

3. 10% Asset Test (Total assets = 1,000m → 10% = **100m**):
   • Tea (500) ✅ | Logistics (350) ✅ | IT (80) ❌ | Tourism (70) ❌

Reportable after 10% tests: **Tea, Logistics, IT Services**.

4. 75% External Revenue Test:
   • External revenue of reportable segments = 400 + 250 + 60 = **710m**
   • 710 / 750 = **94.7%** ≥ 75% ✅ (Tourism does NOT need to be added; include in "All other segments").`,
      why:`• Two classic SLFRS 8 traps: (1) The 10% revenue test includes *inter-segment* revenue (910m), while the 75% test uses *external* revenue only (750m); (2) For the profit test, take 10% of the *absolute* profits total (95m), not net profit (80m)!`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Explain</strong> the "management approach" underlying SLFRS 8.',
      answer:`SLFRS 8 requires segments to be identified and reported based on internal reports regularly reviewed by the **Chief Operating Decision Maker (CODM)** to allocate resources and assess performance—allowing investors to see the business through management's eyes.`,
      why:`• Exam tip: Segment measures in SLFRS 8 do not even have to match SLFRS totals if the CODM reviews non-SLFRS internal figures (just reconcile them!).`
    }
  ]
}],

['F','LKAS 10 Events after reporting period',10,
`<p><strong>Apex Distributors PLC</strong> has a year end of <strong>31 March 2026</strong>; financial statements are authorised for issue on <strong>25 May 2026</strong>. Events occurring in April–May 2026:</p>
<ol>
<li><strong>10 April 2026:</strong> A major customer owing Rs. 15m at 31 March 2026 went into liquidation following months of liquidity distress.</li>
<li><strong>22 April 2026:</strong> A warehouse fire destroyed inventory costing Rs. 25m (insured for Rs. 20m).</li>
<li><strong>5 May 2026:</strong> The board declared a final dividend of Rs. 2.00 per share (Rs. 40m total) for FY 2025/26.</li>
</ol>`,
`See structured parts (a)-(b).`,
{
  paper:'Practice Bank', section:'Section A', qno:'CFR Q15',
  title:'Apex Distributors PLC — LKAS 10 Adjusting vs Non-Adjusting Events',
  theoryKey:'LKAS 10 Events after reporting period',
  parts:[
    {
      id:'(a)', marks:7,
      prompt:'<strong>Analyse</strong> the appropriate accounting treatment for each event under LKAS 10.',
      answer:`1. Customer liquidation (10 April 2026): **Adjusting event.** The customer's financial distress existed at 31 March 2026; liquidation merely confirms the credit loss on the year-end receivable. Increase ECL / write off Rs. 15m in FY 2025/26.
2. Warehouse fire (22 April 2026): **Non-adjusting event.** The fire occurred after the reporting date and does not reflect a condition existing at 31 March 2026. Do NOT adjust 31 March 2026 inventory; **disclose** the nature of the event and estimated financial effect (Rs. 25m loss / Rs. 20m insurance) in the notes (assuming going concern is unaffected).
3. Final dividend declared (5 May 2026): **Non-adjusting event.** No present obligation existed at 31 March 2026. Do NOT recognise as a liability; disclose in the notes.`,
      why:`• Key LKAS 10 test: Ask "Did the underlying condition exist AT 31 March 2026?" Bankruptcy confirms pre-existing credit weakness (adjust); a fire after year-end is a new event (disclose only).`
    },
    {
      id:'(b)', marks:3,
      prompt:'<strong>Explain</strong> when a non-adjusting event after the reporting period would require the financial statements to be adjusted.',
      answer:`Under LKAS 10, if an event after the reporting period indicates that the **going concern assumption is no longer appropriate** (e.g., the fire destroyed the entity's sole factory with no insurance and forced liquidation), the entity must NOT prepare financial statements on a going concern basis—it must adjust the basis of preparation (break-up basis).`,
      why:`• Going concern is the ONE exception where a post-year-end event forces adjustment even if the event itself occurred after year-end.`
    }
  ]
}]
);
