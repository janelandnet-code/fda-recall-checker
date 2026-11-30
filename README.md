# FDA Recall Checker

A web app for searching U.S. FDA drug recall reports by drug name, built with HTML, CSS and JavaScript.

🔗 **Live demo:** https://janelandnet-code.github.io/fda-recall-checker/

## Why I built it

Before moving into tech, I spent 11+ years in quality assurance and production management in regulated manufacturing, and I hold a Master's in Computational Health Informatics. Recalls were part of my day-to-day work, so for my final JavaScript project I wanted to build something that puts public recall data in front of people in a clear, readable way.

## Features

- **Search** drug recalls by product name (for example: insulin, ibuprofen, metformin)
- **Live data** from the openFDA drug enforcement API
- **Recall cards** showing product, company, reason, recall date, status and FDA classification
- **Class I recalls highlighted in red**, since they are the most serious category
- **Sort** results A to Z, Z to A, newest to oldest, or oldest to newest
- **Loading spinner** while data is fetched
- **Clear messages** for searches with no results and for network errors
- **Responsive layout** for desktop, tablet and mobile

## Built with

- HTML (semantic structure: header, nav, main, footer)
- CSS (Flexbox, CSS Grid, media queries, keyframe animation)
- JavaScript (fetch, async/await, try/catch, array methods such as map and sort)
- [openFDA API](https://open.fda.gov/apis/drug/enforcement/)

## How it works

1. The search form calls `searchRecalls`, which fetches up to 20 matching recalls from openFDA.
2. Results are stored in a `recalls` array and rendered as cards with `map()` and `join()`.
3. Sorting reorders the stored array, so it doesn't need to fetch again.
4. If openFDA returns no results, the app shows a message instead of trying to render an empty list.

## What I'd add next

- A details view for each recall
- Tabs for device and food recalls
- Filters for classification and recall status
- Loading more than 20 results

## Disclaimer

This project is for demonstration and learning only. Data comes from openFDA, which states: "Do not rely on openFDA to make decisions regarding medical care." It is not medical advice.

Built as my final JavaScript project with Frontend Simplified.
