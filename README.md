# Superstore Sales Analysis

**Author:** [Nabamit Dutta](https://github.com/Nabamit)

A US store sells more every year, but it keeps only 12.5 cents of profit from each dollar. This project goes from raw data to a live dashboard. It finds where the profit is lost, and what to change.

### [Open the live Tableau dashboard](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Overview?:language=en-US&:display_count=n&:origin=viz_share_link)

[![Superstore Tableau dashboard in use](images/dashboard.gif)](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Overview?:language=en-US&:display_count=n&:origin=viz_share_link)

There is also an [HTML version of the dashboard](https://nabamit.github.io/Superstore_Sales/Dashboard/HTML/dashboard.html).

**Go to:** [Main results](#main-results) | [Project structure](#project-structure) | [Step by step](#step-by-step) | [Results](#results-charts-and-data) | [Recommendations](#recommendations) | [How to run](#how-to-run)

## Main results

| Sales | Profit | Margin | Orders | Customers |
|---|---:|---:|---:|---:|
| \$2,297,201 | \$286,397 | 12.5% | 5,009 | 793 |

1. **Discounts above 20% lose money.** They are 13.9% of order lines and lose \$135,376.
2. **Furniture earns little.** Its margin is 2.5%. Tables lose \$17,725, but make 18.5% with no discount.
3. **Ten states lose \$98,247.** Texas, Ohio, Pennsylvania and Illinois lose the most.
4. **Central looks weak because of discounts.** Its margin is 7.9%, but 24.8% on lines up to 20% off.
5. **The top 20% of customers by profit bring 81.7% of net profit.**

## Questions

1. How did sales and profit change from 2014 to 2017, and is there a season?
2. Which categories and sub-categories make or lose money?
3. Which regions and states lose money, and why?
4. How does discount affect profit?
5. Is profit concentrated in a few customers?

## Project structure

The project has five steps. Each step uses the output of the step before it.

```mermaid
flowchart LR
  A[Raw data] --> B[Cleaning] --> C[Analysis and tests] --> D[Dashboard] --> E[Report]
```

| Step | Folder | What is inside |
|---|---|---|
| 1. Raw data | [Raw_Data](Raw_Data) | [Links to the data, first rows and column meanings](Raw_Data/raw_data.md) |
| 2. Cleaning | [Clean_Data](Clean_Data) | [Cleaning notebook](Clean_Data/superstore_cleaning.ipynb), [clean order lines](Clean_Data/superstore_clean.csv), [clean orders](Clean_Data/orders_clean.csv), [notes](Clean_Data/clean_data.md) |
| 3. Analysis | [Analysis](Analysis) | [Analysis notebook](Analysis/superstore_analysis.ipynb), [answers and tests](Analysis/analyze_data.md) |
| 4. Dashboard | [Dashboard](Dashboard) | Tableau: [live](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Overview?:language=en-US&:display_count=n&:origin=viz_share_link), [workbook](Dashboard/Tableau/Superstore_Dashboard.twbx), [notes](Dashboard/Tableau/tableau_dashboard.md)<br>HTML: [live](https://nabamit.github.io/Superstore_Sales/Dashboard/HTML/dashboard.html), [notes](Dashboard/HTML/dashboard.md)<br>[Story notebook](Dashboard/superstore_dashboard_story.ipynb) |
| 5. Report | [Report](Report) | [Full report](Report/Superstore_Sales_Report.pdf), [1-page executive summary](Report/Executive_Summary.pdf) |
| All in one | Main folder | [superstore_eda.ipynb](superstore_eda.ipynb): cleaning, EDA, tests and insights in one notebook |

### File structure

```text
Superstore_Sales/
├── README.md
├── superstore_eda.ipynb                  full project in one notebook
├── index.html                            opens the HTML dashboard
├── LICENSE
├── Raw_Data/
│   └── raw_data.md                       links to the raw data, and its columns
├── Clean_Data/
│   ├── superstore_cleaning.ipynb         cleaning notebook
│   ├── superstore_clean.csv              one row for each order line
│   ├── orders_clean.csv                  one row for each order
│   ├── cleaning_log.csv                  list of cleaning steps
│   └── clean_data.md
├── Analysis/
│   ├── superstore_analysis.ipynb         charts and hypothesis tests
│   └── analyze_data.md                   answers and test results
├── Dashboard/
│   ├── Tableau/
│   │   ├── Superstore_Dashboard.twbx     Tableau workbook, with its data
│   │   ├── tableau_dashboard.md          live link, pages and filters
│   │   └── tableau_guide.md              how to build a similar one
│   ├── HTML/
│   │   ├── dashboard.html, .css, .js     the HTML dashboard
│   │   ├── dashboard_data.js             its data, made by the notebook
│   │   ├── dashboard.gif                 the HTML dashboard in use
│   │   └── dashboard.md                  live link, files and pages
│   ├── superstore_dashboard_story.ipynb  story, charts and data file
│   ├── outputs/                          6 charts as PNG and HTML
│   └── dashboard.html                    sends the old link to HTML/
├── Report/
│   ├── Superstore_Sales_Report.pdf
│   └── Executive_Summary.pdf
└── images/                               Tableau pictures and GIF
```

## Step by step

### 1. The data

The data is the Superstore sample: 9,994 order lines and 21 columns, from January 2014 to December 2017. One row is one product in one order.

- Exact file used here: [Sample_Superstore.csv](https://github.com/Nabamit/Superstore_Sales/blob/e814900/data/Sample_Superstore.csv)
- Other sources: [Kaggle](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final) and [Tableau sample data](https://public.tableau.com/app/learn/sample-data)
- First rows and column meanings: [raw_data.md](Raw_Data/raw_data.md)

### 2. Investigation and cleaning

First I checked types, missing values, duplicates, spelling and wrong values. Then I fixed only what was wrong.

| Problem found | What I did |
|---|---|
| Dates were stored as text | Changed both date columns to real dates. All 9,994 rows worked |
| 438 postal codes had lost their first zero | Put the zero back |
| 273 product names had extra or hidden spaces | Removed the spaces |
| 1 line looks like a duplicate | Kept and marked it, because it may be real |
| Missing values | There were none |

No row was deleted. Total sales and profit are the same as in the raw file.

Open: [cleaning notebook](Clean_Data/superstore_cleaning.ipynb) | [clean data](Clean_Data/superstore_clean.csv) | [cleaning notes](Clean_Data/clean_data.md)

### 3. Analysis and tests

I studied one column at a time, then two together, then more. Six statistical checks support the findings.

| Question | Result |
|---|---|
| Is more discount linked with less profit? | Yes. Spearman rho = -0.54 |
| Is profit different with and without a discount? | Yes. \$66.90 against -\$6.66 for each line |
| Do regions have different margins? | Yes, but the effect is small. Central is lowest |
| Are ship mode and customer segment linked? | No clear link (p = 0.083) |
| What is the average order value? | \$458.61, with a 95% range from \$432 to \$485 |
| Are sales and profit normally distributed? | No. So rank tests are also used |

Open: [analysis notebook](Analysis/superstore_analysis.ipynb) | [all answers and tests](Analysis/analyze_data.md)

### 4. Dashboard

The main dashboard is made in Tableau. It has five pages and nine filters. Click a chart, and the other charts on the page change. The same dashboard is also made with plain HTML, CSS and JavaScript.

[![Overview page](images/dashboard.png)](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Overview?:language=en-US&:display_count=n&:origin=viz_share_link)

| Products | Places |
|---|---|
| [![Products page](images/page_products.png)](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Products?:language=en-US&:display_count=n&:origin=viz_share_link) | [![Places page](images/page_places.png)](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Places?:language=en-US&:display_count=n&:origin=viz_share_link) |
| **Discounts** | **Customers** |
| [![Discounts page](images/page_discounts.png)](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Discounts?:language=en-US&:display_count=n&:origin=viz_share_link) | [![Customers page](images/page_customers.png)](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Customers?:language=en-US&:display_count=n&:origin=viz_share_link) |

Open: [live Tableau dashboard](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Overview?:language=en-US&:display_count=n&:origin=viz_share_link) | [Tableau workbook](Dashboard/Tableau/Superstore_Dashboard.twbx) | [Tableau notes](Dashboard/Tableau/tableau_dashboard.md)

Open: [live HTML dashboard](https://nabamit.github.io/Superstore_Sales/Dashboard/HTML/dashboard.html) | [HTML notes](Dashboard/HTML/dashboard.md) | [story notebook](Dashboard/superstore_dashboard_story.ipynb)

### 5. Report

Open: [full report (PDF)](Report/Superstore_Sales_Report.pdf) | [executive summary (PDF)](Report/Executive_Summary.pdf)

## Results: charts and data

The charts below are from the Tableau dashboard.

### Sales grow, and the end of the year is strong

![Monthly sales](images/1_sales_by_month.png)

| Year | Sales | Profit | Margin | Average discount |
|---|---:|---:|---:|---:|
| 2014 | \$484,247 | \$49,544 | 10.2% | 15.8% |
| 2015 | \$470,533 | \$61,619 | 13.1% | 15.6% |
| 2016 | \$609,206 | \$81,795 | 13.4% | 15.5% |
| 2017 | \$733,215 | \$93,439 | 12.7% | 15.6% |

Sales grew 51.4% from 2014 to 2017. September, November and December hold 42.9% of all sales.

### Discounts above 20% turn profit into loss

![Average profit at each discount level](images/3_profit_by_discount.png)

| Discount | Sales | Profit | Margin | Order lines |
|---|---:|---:|---:|---:|
| No discount | \$1,087,908 | \$320,988 | 29.5% | 4,798 |
| 1-20% | \$846,522 | \$100,785 | 11.9% | 3,803 |
| 21-40% | \$234,138 | -\$35,817 | -15.3% | 460 |
| Over 40% | \$128,632 | -\$99,559 | -77.4% | 933 |

### Three product groups lose money

![Profit by sub-category](images/2_profit_by_subcategory.png)

| Category | Sales | Profit | Margin | Average discount |
|---|---:|---:|---:|---:|
| Technology | \$836,154 | \$145,455 | 17.4% | 13.2% |
| Office Supplies | \$719,047 | \$122,491 | 17.0% | 15.7% |
| Furniture | \$742,000 | \$18,451 | 2.5% | 17.4% |

Tables (-\$17,725), Bookcases (-\$3,473) and Supplies (-\$1,189) lose money.

### Ten states lose money, and all of them have deep discounts

![Profit by state](images/4_profit_by_state.png)

The five states with the biggest loss:

| State | Sales | Profit | Margin | Average discount |
|---|---:|---:|---:|---:|
| Texas | \$170,188 | -\$25,729 | -15.1% | 37.0% |
| Ohio | \$78,258 | -\$16,971 | -21.7% | 32.5% |
| Pennsylvania | \$116,512 | -\$15,560 | -13.4% | 32.9% |
| Illinois | \$80,166 | -\$12,608 | -15.7% | 39.0% |
| North Carolina | \$55,603 | -\$7,491 | -13.5% | 28.4% |

### Central is weak because of its discounts

![Margin by region](images/5_margin_by_region.png)

| Region | Sales | Profit | Margin | Average discount |
|---|---:|---:|---:|---:|
| West | \$725,458 | \$108,418 | 14.9% | 10.9% |
| East | \$678,781 | \$91,523 | 13.5% | 14.5% |
| South | \$391,722 | \$46,749 | 11.9% | 14.7% |
| Central | \$501,240 | \$39,706 | 7.9% | 24.0% |

### A few customers bring most of the profit

![Running total of profit by customer](images/6_customer_profit.png)

155 customers give a net loss of \$71,224.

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
- One possible duplicate line (\$281 of sales) was kept and marked.

## How to run

```text
pip install pandas numpy scipy matplotlib statsmodels plotly kaleido jupyter
jupyter notebook superstore_eda.ipynb
```

The first part downloads the raw data, so you need the internet. The story notebook needs Google Chrome to save PNG files. To see the dashboards, open `Dashboard/Tableau/Superstore_Dashboard.twbx` in Tableau Public, or `Dashboard/HTML/dashboard.html` in a browser.

## Data source and licence

- **Data:** Tableau "Sample - Superstore". The data belongs to its owners.
- **Licence:** MIT, see [LICENSE](LICENSE).
