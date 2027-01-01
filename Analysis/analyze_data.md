# Analysis

Notebook: [superstore_analysis.ipynb](superstore_analysis.ipynb). It reads the files in [Clean_Data](../Clean_Data/clean_data.md).

## Questions and answers

**1. How did sales and profit change, and is there a season?**
Sales grew 51% from 2014 to 2017 (\$484K to \$733K). Profit grew 89%. September, November and December hold 42.9% of sales. February holds only 2.6%.

**2. Which products make or lose money?**
Technology (17.4% margin) and Office Supplies (17.0%) do well. Furniture has only 2.5%. Three sub-categories lose money: Tables (-\$17,725), Bookcases (-\$3,473) and Supplies (-\$1,189). Tables make 18.5% when sold with no discount.

**3. Which places lose money, and why?**
Ten states lose \$98,247 together. Texas (-\$25,729), Ohio (-\$16,971), Pennsylvania (-\$15,560) and Illinois (-\$12,608) are the worst. Every line in these ten states had a discount. Central has the lowest margin (7.9%), but 24.8% on lines up to 20% off.

**4. How does discount affect profit?**
Every level up to 20% makes money in total. Every level of 30% or more loses money. Lines above 20% off are 13.9% of lines and lose \$135,376.

**5. Is profit concentrated in a few customers?**
Yes. The top 20% of customers by profit bring 81.7% of net profit and 41.2% of sales. 155 customers give a net loss of \$71,224.

## Hypothesis tests

We use a 5% limit for p. With almost 10,000 rows, the effect size is more useful than the p-value.

| # | H0 | Test and why | p-value | Effect size | Meaning |
|---|---|---|---|---|---|
| 1 | Discount and profit are not related | Pearson, and Spearman because of outliers | below 1e-100 | r = -0.22, rho = -0.54. With margin: r = -0.86 | Reject H0. More discount goes with less profit |
| 2 | Profit is the same with and without a discount | Welch t-test (different spread), checked with Mann-Whitney | 4.4e-55 | \$73.56 per line, rank-biserial 0.50 | Reject H0. \$66.90 without discount, -\$6.66 with one |
| 3 | Margin is the same in all regions | Kruskal-Wallis (not normal), then Dunn with Holm | 4.1e-51 | epsilon squared 0.024 | Reject H0. Central is lowest. On lines up to 20% off the effect is only 0.003 |
| 4 | Ship mode and segment are not related | Chi-square on orders | 0.083 | Cramer's V 0.033 | Do not reject H0. No clear link |
| 5 | (interval, no H0) | 95% confidence interval, t and bootstrap | - | \$458.61, from \$432 to \$485 | The middle order is only \$151.96 |
| 6 | Sales and profit are normal | Shapiro-Wilk on 5,000 lines, Q-Q plot | below 1e-80 | skew 12.97 and 7.56 | Reject H0. So we prefer rank tests |

## Corrections to the first project notes

- **Ship mode and segment:** the notes used order lines and got p = 0.00009. Ship mode is chosen once per order, so orders are the fair unit. On orders p = 0.083, which is not significant.
- **Top 20% of customers:** the notes said 48% of sales. That is right when customers are ranked by sales. Ranked by profit, it is 41.2%.
- **Product names:** the notes said 1,848 names. The file has 1,850.

## What if discounts stop at 20%?

A simple scenario, not a forecast. The 1,393 lines above 20% off are priced at 20% off. Costs stay the same.

| Buyers who stay | Total profit | Change |
|---|---|---|
| 0% | \$421,773 | +\$135,376 |
| 50% | \$463,681 | +\$177,284 |
| 100% | \$505,588 | +\$219,191 |

## Limits

The data shows links, not proof of cause. Lines in one order are related. This is a sample dataset for training, not a real company.
