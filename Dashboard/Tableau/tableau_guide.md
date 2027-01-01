# Build a similar dashboard in Tableau

The finished workbook is [Superstore_Dashboard.twbx](Superstore_Dashboard.twbx). This guide shows a simple way to build a similar one by hand in Tableau Public. Some sizes and names are different in the finished file.

## 1. Connect the data

1. Open Tableau Public. Choose **Connect > Text file** and open `Clean_Data/superstore_clean.csv`.
2. Check the types: `Order Date` and `Ship Date` = Date. `Postal Code` = String, with geographic role ZIP Code. `State` = geographic role State/Province.
3. Check the totals: Sales = \$2,297,201 and Profit = \$286,397.

## 2. Calculated fields

| Name | Formula |
|---|---|
| Margin | `SUM([Profit]) / SUM([Sales])` |
| Orders | `COUNTD([Order ID])` |
| Average order value | `SUM([Sales]) / COUNTD([Order ID])` |
| Loss line share | `AVG(IF [Profit] < 0 THEN 1 ELSE 0 END)` |
| Is loss colour | `SUM([Profit]) < 0` |
| Measure value | `CASE [Choose measure] WHEN "Sales" THEN SUM([Sales]) WHEN "Profit" THEN SUM([Profit]) WHEN "Margin" THEN [Margin] END` |

For the last one, first make a text **parameter** called `Choose measure` with the list Sales, Profit, Margin. Show the parameter control.

## 3. Sheets

| Sheet | Columns | Rows | Colour / marks |
|---|---|---|---|
| KPI cards (one sheet each) | - | - | Put the measure on Text |
| Trend | Month of Order Date (continuous) | Measure value | Area, orange |
| Category and Region bars | Measure value | Category (or Region) | Is loss colour |
| Sub-category profit | SUM(Profit) | Sub-Category, sorted by profit | Is loss colour |
| Category share | Category on Colour | SUM(Sales) on Angle | Pie. Add a second white circle on a dual axis to make a donut |
| Strong months | Month of Order Date | SUM(Profit) on Colour and Text | Square, light to dark orange |
| Discount levels | Discount (dimension, discrete) | AVG(Profit) | Is loss colour |
| Product and discount heat map | Discount Band | Sub-Category | Square, AVG(Profit), red-orange, centre 0 |
| State map | Longitude | Latitude, State on Detail | Filled map, SUM(Profit), red-orange, centre 0 |
| Discount and margin | AVG(Discount) | Margin, State on Detail | Circle, size = SUM(Sales) |
| Customer running total | Customer ID, sorted by profit (high to low) | SUM(Profit) with table calculation Running Total | Area |

Colours: orange `#E8892B` for profit, dark red `#B3261E` for loss, blue `#3D8FE8`, green `#1FA35C`, dark orange `#C25500` for the menu, cream `#FBF5EC` for the background.

## 4. Dashboard

1. New dashboard, size 1366 x 768.
2. Put the menu and filters on the left, the title at the top, KPI cards below the title, and charts below. Set the dashboard background to cream.
3. Add filters: Year, Region, Category, Segment, Discount Band. Set each to **Apply to worksheets > All using this data source**.
4. On each chart, choose **Use as Filter**, so a click filters the others.
5. Make one dashboard for each page, and add **Navigation** buttons.

## 5. Check and publish

1. Compare with the HTML dashboard. Filter Texas: profit must be -\$25,729. Filter Central: margin must be 7.9%.
2. Choose **File > Save to Tableau Public**. Anyone can see it there.
