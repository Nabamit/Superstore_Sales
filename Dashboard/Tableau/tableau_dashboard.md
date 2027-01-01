# Tableau dashboard

**Live:** [Open the dashboard on Tableau Public](https://public.tableau.com/views/Superstore_Dashboard_17987910621050/Overview?:language=en-US&:display_count=n&:origin=viz_share_link)

It has the same five pages and the same look as the [HTML dashboard](../HTML/dashboard.md), but it is made in Tableau.

![Tableau dashboard in use](../../images/dashboard.gif)

## How to open it

- Use the live link. You do not need an account. Or
- download [Superstore_Dashboard.twbx](Superstore_Dashboard.twbx) and open it in Tableau Public 2026.2 or newer. The data is inside the file. Press F7 for full screen.

## Files

| File | Use |
|---|---|
| [Superstore_Dashboard.twbx](Superstore_Dashboard.twbx) | The Tableau workbook: 5 dashboards, 51 sheets, the clean data and the background pictures |
| [tableau_guide.md](tableau_guide.md) | How to build a similar dashboard by hand |

## Pages

| Page | What it shows |
|---|---|
| Overview | Main numbers, trend by month, share of lines that make profit, categories, strong months, regions, profit tracker by state |
| Products | Sub-categories, profit by product and discount, best and worst products |
| Places | State map, regions, discount against margin |
| Discounts | Profit at each discount level, and a "what if" slider for a 20% limit |
| Customers | Running total of profit, segments, best and worst customers |

## Filters and clicks

- **Left menu:** click a page name to open it.
- **Filters:** Year, Quarter, Region, Category, Segment, Discount band, State, Sub-category, Ship mode. A filter changes all five pages.
- **Measure:** Sales, Profit, Profit margin, Units or Average discount.
- **Click** a bar, state, slice, month or table row to filter the other charts on that page. Online this can take a few seconds.
- **To clear a click,** click the same item again, beside its text.
- **To clear a filter,** set the list back to (All).

## Good to know

- The page has a fixed size (1440 x 900), so it is best on a computer.
- The small change under each number compares 2017 with 2016.
- The state map uses equal squares, so small states are easy to see and click.
- The data is `Clean_Data/superstore_clean.csv`. Sales are \$2,297,201 and profit is \$286,397, the same as in the notebooks.
