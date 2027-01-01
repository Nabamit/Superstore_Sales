# Clean data

Made by [superstore_cleaning.ipynb](superstore_cleaning.ipynb).

| File | Rows | Columns | One row is |
|---|---|---|---|
| [superstore_clean.csv](superstore_clean.csv) | 9,994 | 28 | One product line in an order |
| [orders_clean.csv](orders_clean.csv) | 5,009 | 13 | One order |
| [cleaning_log.csv](cleaning_log.csv) | 7 | 3 | One cleaning step |

## What was cleaned

| Step | Rows affected | Reason |
|---|---|---|
| Fix spaces in Product Name | 273 | Hidden, double or trailing spaces |
| Parse Order Date | 9994 | Text changed to a real date |
| Parse Ship Date | 9994 | Text changed to a real date |
| Restore zero in Postal Code | 438 | US postal codes have 5 digits |
| Flag possible duplicate line | 1 | Kept: cannot prove it is an error |
| Drop Country and Row ID | 9994 | One value only / line number only |
| Add 8 new columns | 9994 | Made from existing columns |

No row was deleted and no value was invented. Sales (\$2,297,200.86) and profit (\$286,397.02) match the raw file.

## superstore_clean.csv

### First 5 rows

| Order ID | Order Date | Ship Date | Ship Mode | Customer ID | Customer Name | Segment | City | State | Postal Code | Region | Product ID | Category | Sub-Category | Product Name | Sales | Quantity | Discount | Profit | Possible Duplicate | Year | Quarter | Month | Weekday | Ship Days | Profit Margin | Discount Band | Is Loss |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CA-2016-152156 | 2016-11-08 | 2016-11-11 | Second Class | CG-12520 | Claire Gute | Consumer | Henderson | Kentucky | 42420 | South | FUR-BO-10001798 | Furniture | Bookcases | Bush Somerset Collection Bookcase | 261.96 | 2 | 0.0 | 41.9136 | False | 2016 | 4 | 11 | Tuesday | 3 | 0.16 | No discount | False |
| CA-2016-152156 | 2016-11-08 | 2016-11-11 | Second Class | CG-12520 | Claire Gute | Consumer | Henderson | Kentucky | 42420 | South | FUR-CH-10000454 | Furniture | Chairs | Hon Deluxe Fabric Upholstered Stacking Chairs, Rounded Back | 731.94 | 3 | 0.0 | 219.582 | False | 2016 | 4 | 11 | Tuesday | 3 | 0.3 | No discount | False |
| CA-2016-138688 | 2016-06-12 | 2016-06-16 | Second Class | DV-13045 | Darrin Van Huff | Corporate | Los Angeles | California | 90036 | West | OFF-LA-10000240 | Office Supplies | Labels | Self-Adhesive Address Labels for Typewriters by Universal | 14.62 | 2 | 0.0 | 6.8714 | False | 2016 | 2 | 6 | Sunday | 4 | 0.47 | No discount | False |
| US-2015-108966 | 2015-10-11 | 2015-10-18 | Standard Class | SO-20335 | Sean O'Donnell | Consumer | Fort Lauderdale | Florida | 33311 | South | FUR-TA-10000577 | Furniture | Tables | Bretford CR4500 Series Slim Rectangular Table | 957.5775 | 5 | 0.45 | -383.031 | False | 2015 | 4 | 10 | Sunday | 7 | -0.4 | Over 40% | True |
| US-2015-108966 | 2015-10-11 | 2015-10-18 | Standard Class | SO-20335 | Sean O'Donnell | Consumer | Fort Lauderdale | Florida | 33311 | South | OFF-ST-10000760 | Office Supplies | Storage | Eldon Fold 'N Roll Cart System | 22.368 | 2 | 0.2 | 2.5164 | False | 2015 | 4 | 10 | Sunday | 7 | 0.1125 | 1-20% | False |

### Columns

| Column | Meaning |
|---|---|
| Order ID | Order code. It repeats when an order has many lines |
| Order Date | Day of the order |
| Ship Date | Day of shipping |
| Ship Mode | Same Day, First Class, Second Class or Standard Class |
| Customer ID | Customer code |
| Customer Name | Customer name (sample data) |
| Segment | Consumer, Corporate or Home Office |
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
| Possible Duplicate | True for 1 line that repeats the line before it |
| Year | Year of the order |
| Quarter | Quarter, 1 to 4 |
| Month | Month, 1 to 12 |
| Weekday | Day of the week |
| Ship Days | Days from order to shipping |
| Profit Margin | Profit divided by Sales |
| Discount Band | No discount, 1-20%, 21-40%, Over 40% |
| Is Loss | True when Profit is below 0 |

## orders_clean.csv

### First 5 rows

| Order ID | Order Date | Ship Date | Ship Mode | Ship Days | Customer ID | Segment | State | Region | Lines | Units | Sales | Profit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CA-2014-100006 | 2014-09-07 | 2014-09-13 | Standard Class | 6 | DK-13375 | Consumer | New York | East | 1 | 3 | 377.97 | 109.6113 |
| CA-2014-100090 | 2014-07-08 | 2014-07-12 | Standard Class | 4 | EB-13705 | Corporate | California | West | 2 | 9 | 699.192 | -19.089 |
| CA-2014-100293 | 2014-03-14 | 2014-03-18 | Standard Class | 4 | NF-18475 | Home Office | Florida | South | 1 | 6 | 91.056 | 31.8696 |
| CA-2014-100328 | 2014-01-28 | 2014-02-03 | Standard Class | 6 | JC-15340 | Consumer | New York | East | 1 | 1 | 3.928 | 1.3257 |
| CA-2014-100363 | 2014-04-08 | 2014-04-15 | Standard Class | 7 | JM-15655 | Corporate | Arizona | West | 2 | 5 | 21.376 | 7.7192 |

### Columns

| Column | Meaning |
|---|---|
| Order ID | Order code, unique here |
| Order Date | Day of the order |
| Ship Date | Day of shipping |
| Ship Mode | Delivery speed |
| Ship Days | Days from order to shipping |
| Customer ID | Customer code |
| Segment | Customer type |
| State | State |
| Region | Region |
| Lines | Number of product lines |
| Units | Number of units |
| Sales | Order value in US dollars |
| Profit | Order profit in US dollars |

**Tip:** read `Postal Code` as text, or the first zero is lost again.
