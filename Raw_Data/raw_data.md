# Raw data

The raw file is not stored in this folder. Use one of these links:

- **Exact file used in this project:** [Sample_Superstore.csv](https://github.com/Nabamit/Superstore_Sales/blob/e814900/data/Sample_Superstore.csv) ([direct download](https://raw.githubusercontent.com/Nabamit/Superstore_Sales/e814900/data/Sample_Superstore.csv))
- **Kaggle copy:** [vivek468/superstore-dataset-final](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final)
- **Original source:** [Tableau sample data](https://public.tableau.com/app/learn/sample-data)

## Sample_Superstore.csv

- **Size:** 9,994 rows and 21 columns (2.3 MB)
- **One row:** one product line inside an order
- **Time:** 3 January 2014 to 30 December 2017
- **Encoding:** Windows-1252. Reading it as UTF-8 fails.
- **Missing values:** none

### First 5 rows

| Row ID | Order ID | Order Date | Ship Date | Ship Mode | Customer ID | Customer Name | Segment | Country | City | State | Postal Code | Region | Product ID | Category | Sub-Category | Product Name | Sales | Quantity | Discount | Profit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | CA-2016-152156 | 11/8/2016 | 11/11/2016 | Second Class | CG-12520 | Claire Gute | Consumer | United States | Henderson | Kentucky | 42420 | South | FUR-BO-10001798 | Furniture | Bookcases | Bush Somerset Collection Bookcase | 261.96 | 2 | 0 | 41.9136 |
| 2 | CA-2016-152156 | 11/8/2016 | 11/11/2016 | Second Class | CG-12520 | Claire Gute | Consumer | United States | Henderson | Kentucky | 42420 | South | FUR-CH-10000454 | Furniture | Chairs | Hon Deluxe Fabric Upholstered Stacking Chairs, Rounded Back | 731.94 | 3 | 0 | 219.582 |
| 3 | CA-2016-138688 | 6/12/2016 | 6/16/2016 | Second Class | DV-13045 | Darrin Van Huff | Corporate | United States | Los Angeles | California | 90036 | West | OFF-LA-10000240 | Office Supplies | Labels | Self-Adhesive Address Labels for Typewriters by Universal | 14.62 | 2 | 0 | 6.8714 |
| 4 | US-2015-108966 | 10/11/2015 | 10/18/2015 | Standard Class | SO-20335 | Sean O'Donnell | Consumer | United States | Fort Lauderdale | Florida | 33311 | South | FUR-TA-10000577 | Furniture | Tables | Bretford CR4500 Series Slim Rectangular Table | 957.5775 | 5 | 0.45 | -383.031 |
| 5 | US-2015-108966 | 10/11/2015 | 10/18/2015 | Standard Class | SO-20335 | Sean O'Donnell | Consumer | United States | Fort Lauderdale | Florida | 33311 | South | OFF-ST-10000760 | Office Supplies | Storage | Eldon Fold 'N Roll Cart System | 22.368 | 2 | 0.2 | 2.5164 |

### Columns

| Column | Meaning |
|---|---|
| Row ID | Line number, 1 to 9,994 |
| Order ID | Order code. It repeats when an order has many lines |
| Order Date | Day of the order |
| Ship Date | Day of shipping |
| Ship Mode | Same Day, First Class, Second Class or Standard Class |
| Customer ID | Customer code |
| Customer Name | Customer name (sample data) |
| Segment | Consumer, Corporate or Home Office |
| Country | Always United States |
| City | City |
| State | State (48 states and the District of Columbia) |
| Postal Code | US postal code |
| Region | West, East, Central or South |
| Product ID | Product code |
| Category | Furniture, Office Supplies or Technology |
| Sub-Category | 17 product groups |
| Product Name | Product name |
| Sales | Value of the line in US dollars, after discount |
| Quantity | Number of units |
| Discount | Share taken off the price. 0.2 means 20% |
| Profit | Profit in US dollars. Below 0 means a loss |
