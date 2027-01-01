# HTML dashboard

**Live:** [nabamit.github.io/Superstore_Sales/Dashboard/HTML/dashboard.html](https://nabamit.github.io/Superstore_Sales/Dashboard/HTML/dashboard.html)

It is made with plain HTML, CSS and JavaScript. There is no library and no build step. The same dashboard is also made in Tableau: see the [Tableau notes](../Tableau/tableau_dashboard.md).

![Dashboard in use](dashboard.gif)

## How to open it

- Use the live link, or
- download this folder and open `dashboard.html` in a browser. It works offline.

## Files

| File | Use |
|---|---|
| [dashboard.html](dashboard.html) | The page |
| [dashboard.css](dashboard.css) | Colours and layout |
| [dashboard.js](dashboard.js) | Filters and charts |
| [dashboard_data.js](dashboard_data.js) | The data. Made by the story notebook |
| [superstore_dashboard_story.ipynb](../superstore_dashboard_story.ipynb) | Tells the story, saves the charts and makes the data file |
| [outputs](../outputs) | 6 charts as PNG and interactive HTML |
| [dashboard.gif](dashboard.gif) | The short film above |

## Pages

| Page | What it shows |
|---|---|
| Overview | Main numbers, trend by month, share of lines that make profit, categories, strong months, regions, profit tracker table |
| Products | Sub-categories, profit by product and discount, best and worst products |
| Places | State map, regions, discount against margin |
| Discounts | Profit at each discount level, and a "what if" slider for a 20% limit |
| Customers | Running total of profit, segments, best and worst customers |

## Filters and clicks

- **Left menu:** the pages are at the top, the filters are below. Click a filter name to open it. An orange number shows how many values are chosen.
- **Filters:** Year, Quarter, Region, Category, Segment, Discount band, State, Sub-category, Ship mode.
- **Search:** type a state, product or customer at the top, then click a result to filter.
- **Measure:** Sales, Profit, Profit margin, Units or Average discount. Some charts always show one measure, and their title says so.
- **Click** a bar, state, slice, month or table row to filter the other charts. Click again to undo.
- **Table button** (round, on each chart) shows the exact numbers.
- **Profit tracker:** choose State, Sub-category, Product or Customer. Search it, or click a column name to sort.
- **Clear all filters** resets everything.

## Colours

| Colour | Meaning |
|---|---|
| Orange `#E8892B` | Main colour, and profit |
| Dark red `#B3261E` | Loss |
| Blue `#3D8FE8`, green `#1FA35C` | Other categories |
| Dark orange `#C25500` | The chosen page or filter, and the best month |

## Good to know

- The small change under each number compares the latest chosen year with the year before it.
- Tracker status: **Losing money** is profit below 0. **Low margin** is below 10%. **Healthy** is 10% or more.
- The state map uses equal squares, so small states are easy to see and click.
- Products are grouped by name. A few different products share one name.
- All totals come from the clean data and match the notebooks.
