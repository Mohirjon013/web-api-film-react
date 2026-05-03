# 🎬 Movie Explorer

A React application for browsing and filtering movies using the TMDB (The Movie Database) API. Users can search by title, filter by rating score, and filter by release year range

## Features

- Browse movies by category: **Top Rated**, **Popular**, and **Upcoming**
- Search movies by **title** in real time
- Filter by exact **rating score**
- Filter by **release year range** (min / max)
- **Pagination** to navigate between pages of results
- All filters work simultaneously and apply on every API call

---


## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI library |
| Vite | Build tool and dev server |
| Axios | HTTP requests to TMDB API |
| React Context API | Global state management for movie list |
| TMDB API | Movie data source |
| Tailwind CSS | Styling |

---


## Architecture Decisions

**Single source of truth for filtering**

All filtering logic lives in `App.jsx` inside one `useEffect`. Every time a filter changes, a fresh API request is made and the results are filtered in memory before being stored in context. This prevents a common bug where filtering a already-filtered list destroys data permanently.

**Pure UI components**

`Search.jsx` contains no business logic — it only holds inputs and calls setter functions passed as props. This makes it easy to test and reuse.

**React Context for shared state**

The movies list is stored in a Context provider (`MovieContext`) so both `App.jsx` (which writes) and `Movies.jsx` (which reads) can access it without prop drilling.

---


### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/web-film-react.git
cd web-film-react

# Install dependencies
npm install
```

## What I Learned

- Managing multiple filters cleanly with a single `useEffect`
- Avoiding state mutation bugs by always filtering fresh API data
- Separating UI components from data/logic components
- Using React Context to share state without prop drilling

