# Testing Guide — Student Record Manager

Run the project by opening `index.html` in a browser.

| Test | Action | Expected result |
|---|---|---|
| Initial display | Load the page | 12 student rows appear |
| Name search | Type `Al Suhail` | Only Al Suhail's record appears |
| No match | Search `Unknown Student` | Empty-state message appears; stats show zero |
| Course filter | Select `Data Science` | Only Data Science records appear |
| Marks filter | Enter min 80 and max 100, click Apply | Only marks from 80 through 100 appear |
| Name sort | Select Name: A to Z / Z to A | Rows reorder alphabetically |
| Marks sort | Select Marks: High to low / Low to high | Rows reorder by marks |
| Statistics | Apply any filter | Count, average and topper reflect only visible rows |
| Reset | Click Reset filters | All records return; default sort is A to Z |
| Mobile layout | Resize browser to phone width | Controls and table remain usable (table may scroll horizontally) |

## Calculation check
For any visible list:
- Total students = number of visible records.
- Average marks = sum of visible marks ÷ number of visible records.
- Topper = visible student with the highest marks.
