# Dashboard

**Live:** [nabamit.github.io/Superstore_Sales/Dashboard/dashboard.html](https://nabamit.github.io/Superstore_Sales/Dashboard/dashboard.html)

It is made with plain HTML, CSS and JavaScript. There is no library and no build step.

![Dashboard](../images/dashboard.png)

## How to open it

- Use the live link, or
- download this folder and open `dashboard.html` in a browser. It works offline.

## Files

| File | Use |
|---|---|
| [dashboard.html](dashboard.html) | The page |
| [dashboard.css](dashboard.css) | Colours and layout |
| [dashboard.js](dashboard.js) | Filters and charts |
| [dashboard_data.js](dashboard_data.js) | The data. Made by the notebook |
| [superstore_dashboard_story.ipynb](superstore_dashboard_story.ipynb) | Tells the story, saves the charts and makes the data file |
| [outputs](outputs) | 6 charts as PNG and interactive HTML |
| [tableau_guide.md](tableau_guide.md) | How to build the same dashboard in Tableau |

## Pages

| Page | What it shows |
|---|---|
| Overview | Trend by month, categories, strong months, regions |
| Products | Sub-categories, profit by product and discount, best and worst products |
| Places | State map, regions, discount against margin |
| Discounts | Profit at each discount level, and a "what if" slider for a 20% limit |
| Customers | Running total of profit, segments, best and worst customers |

## Slicers and clicks

- **Measure:** Sales, Profit, Profit margin, Units or Average discount. It changes the main charts. Some charts always show one measure, and their title says so.
- **Filters:** Year, Quarter, Region, Category, Segment, Discount band, State, Sub-category, Ship mode.
- **Click** a bar, state, cell or table row to filter the other charts. Click again to undo.
- **Clear all filters** resets everything.
- **Show table** changes a chart into exact numbers.

## Good to know

- The state map uses equal squares, so small states are easy to see and click.
- Products are grouped by name. A few different products share one name.
- All totals come from the clean data and match the notebooks.
