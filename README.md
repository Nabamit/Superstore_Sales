# Superstore Sales Analysis

**Author:** [Nabamit Dutta](https://github.com/Nabamit)

### [Open the live dashboard](https://nabamit.github.io/Superstore_Sales/Dashboard/dashboard.html)

[![Dashboard](images/dashboard.png)](https://nabamit.github.io/Superstore_Sales/Dashboard/dashboard.html)

A US store sells more every year, but it keeps only 12.5 cents of profit from each dollar. This project finds out why, and what to change.

## Main results

| Sales | Profit | Margin | Orders | Customers |
|---|---|---|---|---|
| \$2,297,201 | \$286,397 | 12.5% | 5,009 | 793 |

1. **Discounts above 20% lose money.** They are 13.9% of order lines and lose \$135,376.
2. **Furniture earns little.** Its margin is 2.5%. Tables lose \$17,725, but make 18.5% with no discount.
3. **Ten states lose \$98,247.** Texas, Ohio, Pennsylvania and Illinois lose the most.
4. **Central looks weak because of discounts.** Its margin is 7.9%, but 24.8% on lines up to 20% off.
5. **The top 20% of customers bring 81.7% of net profit.**

![Average profit at each discount level](images/3_profit_by_discount.png)

## Questions

1. How did sales and profit change from 2014 to 2017, and is there a season?
2. Which categories and sub-categories make or lose money?
3. Which regions and states lose money, and why?
4. How does discount affect profit?
5. Is profit concentrated in a few customers?

All answers and tests are in [analyze_data.md](Analysis/analyze_data.md).

## Deliverables

| Item | File |
|---|---|
| Full EDA notebook (cleaning, EDA, tests, insights) | [superstore_eda.ipynb](superstore_eda.ipynb) |
| 1-page executive summary | [Executive_Summary.pdf](Report/Executive_Summary.pdf) |
| Full report | [Superstore_Sales_Report.pdf](Report/Superstore_Sales_Report.pdf) |
| Dashboard | [Live](https://nabamit.github.io/Superstore_Sales/Dashboard/dashboard.html) and [notes](Dashboard/dashboard.md) |
| Tableau build guide | [tableau_guide.md](Dashboard/tableau_guide.md) |

## File structure

```text
Superstore_Sales/
├── README.md
├── superstore_eda.ipynb          full project in one notebook
├── Raw_Data/raw_data.md          links to the raw data, and its columns
├── Clean_Data/                   cleaning notebook, clean CSV files, notes
├── Analysis/                     analysis notebook, answers and tests
├── Dashboard/                    dashboard, story notebook, charts, Tableau guide
├── Report/                       full report and executive summary (PDF)
├── images/                       pictures for this page
├── index.html                    opens the dashboard
└── LICENSE
```

## Step by step

1. **Raw data:** [what the file contains](Raw_Data/raw_data.md).
2. **Cleaning:** [notebook](Clean_Data/superstore_cleaning.ipynb) and [notes](Clean_Data/clean_data.md). Fixed dates, 438 postal codes and 273 product names. Totals match the raw file.
3. **Analysis:** [notebook](Analysis/superstore_analysis.ipynb) and [answers](Analysis/analyze_data.md). Six tests with effect sizes.
4. **Dashboard:** [story notebook](Dashboard/superstore_dashboard_story.ipynb) and [notes](Dashboard/dashboard.md).
5. **Report:** [PDF](Report/Superstore_Sales_Report.pdf).

## Results in charts

| | |
|---|---|
| ![Monthly sales](images/1_sales_by_month.png) | ![Profit by sub-category](images/2_profit_by_subcategory.png) |
| ![Profit by state](images/4_profit_by_state.png) | ![Margin by region](images/5_margin_by_region.png) |

## Recommendations

1. **Cap discounts at 20%.** Ask for approval above that. Test it first in Texas, Ohio, Pennsylvania and Illinois.
2. **Fix Tables and Bookcases.** Stop discounting Tables, then work on supplier cost or sell them in sets.
3. **Review Central pricing.** Its average discount is 24.0%, compared with 10.9% in the West.
4. **Grow the winners:** Copiers, Phones, Accessories and Paper.
5. **Look after the best customers,** and review prices for the 155 customers who give a net loss.
6. **Prepare for September to December.** September, November and December alone hold 42.9% of sales.

## Conclusion

The main problem is not a region or a customer group. It is the deep discount. Discounts up to 20% still make money. Discounts of 30% or more lose money at every level.

## Limits

- This is a sample dataset for training, not a real company.
- The data shows links, not proof of cause.
- We do not know how many buyers would leave if discounts were smaller.
- One possible duplicate line (\$281 of sales) was kept and flagged.

## How to run

```text
pip install pandas numpy scipy matplotlib statsmodels plotly kaleido jupyter
jupyter notebook superstore_eda.ipynb
```

The first part downloads the raw data, so you need the internet. The story notebook needs Google Chrome to save PNG files. To see the dashboard, open `Dashboard/dashboard.html`.

## Data source and licence

- **Data:** Tableau "Sample - Superstore" ([Tableau sample data](https://public.tableau.com/app/learn/sample-data), [Kaggle copy](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final)). The data belongs to its owners.
- **Licence:** see [LICENSE](LICENSE).
