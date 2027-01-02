# Rocket Launch Tracker

A full-stack web app for browsing rocket launches. Search and filter launches, open one to see its details, and add, edit or delete comments.

- **Live app:** [Open Rocket Launch Tracker](https://nc-rocket-launch-tracker.netlify.app/nc582/launches)
- **Live API:** [View launches as JSON](https://it302-nc582-projectbackend-2.onrender.com/api/v1/nc582/launches)

The API is hosted on Render, so the first request may take up to a minute if the server has been idle.

## Screenshots

**Home page**

![Home page with a night launch photo and a Browse launches button](home.png)

**Launches**

![Search box, year, rocket, result and company filters, and launch cards](screenshot.png)

**Mission page**

![Mission page for a Starship launch, with photo, key facts, mission story and comments](launch-details.png)

## Features

- Browse launches page by page, with 3, 6 or 12 per page
- Search by launch name
- Filter by year, rocket, result and company, alone or together
- Searching, filtering and paging happen on the server, so the browser downloads one page at a time
- View one launch together with its comments
- Log in with a username and ID to add comments, and edit or delete your own
- Works on phone, tablet and desktop, and with a keyboard

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React, React Router, Axios, plain CSS |
| Backend | Node.js, Express |
| Database | MongoDB |
| Hosting | Netlify (frontend), Render (backend) |

## How it works

```
React  ->  Express routes  ->  controllers  ->  DAOs  ->  MongoDB
```

- **Routes** match each URL to a controller method.
- **Controllers** read the request and send back JSON.
- **DAOs** (data access objects) hold all the MongoDB queries, so database code stays in one place.

When you open a launch, the API uses MongoDB's `$lookup` to fetch the launch and its comments in a single query.

## API

Base path: `/api/v1/nc582/launches`

| Method | Path | What it does |
|---|---|---|
| GET | `/` | List launches, with filters and pagination |
| GET | `/filters` | List the years, rockets, results and companies to filter by |
| GET | `/id/:id` | Get one launch and its comments |
| POST | `/comment` | Add a comment |
| PUT | `/comment` | Edit a comment |
| DELETE | `/comment` | Delete a comment |

The list accepts these query parameters:

| Parameter | Meaning |
|---|---|
| `name`, `mission` | Partial match, ignores letter case |
| `year` | Launch year in UTC, such as `2026` |
| `rocket`, `status`, `company` | Exact name |
| `page` | Page number, starting at 0 |
| `itemsPerPage` | Launches per page (default 20, maximum 50) |

The list is sorted newest first and returns only the fields a launch card shows, plus `total_results`.

Example: `/api/v1/nc582/launches?company=SpaceX&year=2026&page=0&itemsPerPage=6`

## Run it locally

You need Node.js 20.19 or newer and a MongoDB database.

### 1. Load the data

Import the launch data from `database_export/` into a collection named `launches_nc582`. Comments are saved in `comments_nc582`, which MongoDB creates when the first comment is added.

### 2. Start the backend

Create `backend/.env`:

```
LAUNCHES_DB_URI=your MongoDB connection string
LAUNCHES_NS=your database name
PORT=8000
```

Then run:

```bash
cd backend
npm install
node index.js
```

### 3. Start the frontend

Create `frontend/.env`:

```
REACT_APP_BACKEND_URL=http://localhost:8000
```

In a second terminal, run:

```bash
cd frontend
npm install
npm start
```

Open http://localhost:3000/nc582/launches.

## Project structure

```
backend/
  api/              Routes and controllers
  dao/              MongoDB queries
  server.js         Express app setup
  index.js          Connects to MongoDB and starts the server
database_export/    Launch data
frontend/           React app
```

## Limitations and next steps

- **Live updates:** the app shows a saved copy of the launches, so new launches and results don't appear on their own. Adding live updates is the next step.
- **Sign-in:** login is a simple username and ID, with no password. The API checks that a comment's user ID matches before editing or deleting it, but it doesn't verify who the user is. Adding real authentication would fix this.

## Data

Launches come from [The Space Devs](https://thespacedevs.com) Launch Library API. The live app shows a saved copy of about 1,200 launches, from December 2022 to February 2027, not live updates. `database_export/` holds a smaller sample of 25 launches for running the app locally.

## Author

Nino Chkhaidze: [GitHub](https://github.com/NinoChkhaidze) | [LinkedIn](https://www.linkedin.com/in/nintsi-chkhaidze/)
