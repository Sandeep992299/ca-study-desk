const B='https://www.casrilanka.com/casl/images/stories/',M='https://casrilanka-my.sharepoint.com/:b:/g/personal/educationpilotpapers_casrilanka_org/';
// [year, subject, title, url]. Official CA Sri Lanka suggested solutions.
const P=[
[2026,'F','December 2026 CL-25-1 (Official)','https://www.casrilanka.com/casl/index.php?option=com_content&id=684'],
[2026,'M','December 2026 CL-25-2 (Official)','https://www.casrilanka.com/casl/index.php?option=com_content&id=684'],
[2026,'F','June 2026 CL-25-1',M+'IQCkMbWu6mNUSoUovEduxQnJASWvSeOGOlPPXxb9tPkIVlU?e=UsKgmt'],
[2026,'M','June 2026 CL-25-2',M+'IQAdrQbOvAkAT6yyNmifHqK8AT8hURpyROSzNF7VaSZ8rdA?e=SUW6VL'],
[2026,'F','January 2026 CL2',M+'IQBTg6RRduj7RIqqQc4WcVsEAYx4dbLMQ5sd-npkqXhFPLE?e=aEIBFX'],
[2026,'M','January 2026 CL3',M+'IQDbg23j2S45T44xlhhzlbWSAQdTCCGx9hpzn3M_6VW7OrU?e=0XmBba'],
[2025,'F','June 2025 CL2',M+'ERYyzcntybVAhyGBKCRKy3QByIUwy6rqB_sREIpF_XknPA?e=jFx7nW'],
[2025,'M','June 2025 CL3',M+'ESp6uNUjZslPuV4HYOmNNLUBIiMq0ag0LOGDlKATkcAABQ?e=7V1Mb6'],
[2024,'F','December 2024 CL2',M+'EcfkG-oYD1NOrLvm2FfjqncBa0TtKkHjqKT3Jj6zZIJ2nw?e=m7fqYu'],
[2024,'M','December 2024 CL3',M+'EYl_nahBTgBJp6lwOz7UkBgB_Bvkvi6Y3qHAqLwfYSM9cw?e=NwlYTn'],
[2023,'F','December 2023 CL2',M+'EeToXEgKKGFBiTNZG8ufVVwB9vvCsPIgVAyh1sC7cLC6kA?e=VsqcyO'],
[2023,'M','December 2023 CL3',M+'EWzeaQaXqLpGkvGh5cdL0X8B96IXHzV9nijYsGvz2-EUTQ?e=yg0HhO']];
for(const [y,m,mm,dir] of [[2019,'June','june','2019/pdfs/suggested_solutions/'],[2019,'December','dec','2019/pdfs/suggested_solutions/'],[2018,'December','dec','2018/2018_pdfs/suggested_solutions/']])
P.push([y,'F',m+' '+y+' KC1',B+dir+`kc1_corporate_financial_reporting_${mm}_${y}.pdf`],[y,'M',m+' '+y+' KC2',B+dir+`kc2_corproate_finance_risk_management_${mm}_${y}.pdf`]);
P.push([2017,'F','December 2017 KC1',B+'2018/2018_pdfs/kc1_corporate_financial_reporting_december_2017.pdf'],
[2017,'F','June 2017 KC1',B+'2017/2017_pdfs/kc1_corporate_financial_reporting_june_2017.pdf'],
[2016,'F','December 2016 KC1',B+'2017/2017_pdfs/kc1_corporate_financial_reporting_december_2016.pdf'],
[2016,'F','June 2016 KC1',B+'2016/2016_pdf/suggested_solutions/kc1_corporate_financial_reporting_june_2016.pdf']);
