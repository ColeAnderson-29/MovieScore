# MovieScore

MovieScore is a MERN web app for browsing movies, sharing ratings and reviews, and saving movies to a watchlist. The catalog supports title search, genre filtering, and adding, viewing, editing, and deleting movies.

## Run locally

Use Node.js 22 or later, npm, and either a running local MongoDB instance or a MongoDB Atlas database.

Clone the team repository and open the project folder in VS Code. Replace `REPO_URL` with the team repository's clone URL and use the branch selected for submission.

```sh
git clone REPO_URL MovieScore
cd MovieScore
```

In one terminal at the repository root:

```sh
cd backend
npm ci
cp -n .env.example .env
```

Open `backend/.env` in VS Code. For local MongoDB running on port 27017, keep the example values. For Atlas, set `MONGODB_URI` to the connection URI for the team's demo database before running these commands.

```sh
npm run seed
npm run seed
npm start

Keep `backend/.env` private and include `backend/.env.example` in the submission. The seed adds up to six movies across five genres and preserves existing records with the same title and year. An immediate second run should report zero additions. The API listens on port 5000 by default. [API health](http://localhost:5000/api/health) should return HTTP `200` and `{"database":"connected"}` when MongoDB is connected.

In a second terminal at the repository root:

```sh
cd frontend
npm ci
npm start
```

Open [MovieScore](http://localhost:3000). The frontend currently calls the API on port 5000. If the frontend runs on a different origin, set `CLIENT_ORIGIN` in `backend/.env` to match it.

## Verify the catalog

1. Search for **Arrival** and filter by **Sci-Fi**.
2. Open the result and check that the title, genre, year, and description match the catalog record.
3. Add a temporary movie, return to Browse to find it, edit its description on the details page, and reload to confirm the change persisted.
4. Delete that temporary movie and verify that it no longer appears in Browse.

React Router handles navigation. Axios sends catalog requests to Express under `/api`. The movie router uses the Mongoose `Movie` model to read and write documents in MongoDB.

**Pending team integration** The review router and `Review` model are present. Registration, sign-in, a registered `User` model, authenticated review writes, the review UI and average rating, and the personal watchlist still need integrationin this checkout. Verify each feature in the submission branch before recording its demo.

From `frontend/`, run:

```sh
npm run build
npm test -- --watchAll=false
```

The existing smoke test uses a mocked catalog response. Use the browser walkthrough to verify the live API and database.

## Team roles

| Teammate | Contribution |
| --- | --- |
| Giovanni Fruscella | Movie pages, movie routes and model, and movie presentation |
| Cole Anderson | Review interface, review routes and model, and review presentation |
| Grayson Mueller | Login, registration and watchlist pages, account routes and User model, and account presentation |
| Dominic Tenga | Shared styling, Express setup, MongoDB connection and seed data, README, and design presentation |

## Presentation

**Final YouTube URL: [REPLACE WITH THE TEAM'S FINAL YOUTUBE URL]**

### Dominic’s slides and speaker notes

**Slide 1 — Browsing the catalog**

- Search by title and filter by genre.
- Scan movie cards for title, genre, and year.
- Open a movie for its description and catalog actions.

*Speaker notes (~35 seconds).* “I worked on the shared styling for Browse, movie details, and the forms. I’ll type Arrival and select Sci-Fi so you can see both filters work together. Each card puts the title, genre, and year in the same place. When I open a card, I can read the description and see the available actions. At phone width, the filters stack and the cards fit the screen. I can also tab through Browse and see where the keyboard focus is.”

**Slide 2 — Running the demo locally**

- Express connects to MongoDB before listening.
- Axios calls the Express routes under `/api`.
- The seed script adds six demo movies across five genres.

*Speaker notes (~35 seconds).* “I set up Express to read the MongoDB URI from the backend environment and connect before listening. When Browse loads, Axios sends a GET request to `/api/movies`. Express passes it to Giovanni’s router, and Mongoose reads the catalog from MongoDB. Before the demo I run the seed, which matches movies by title and year. A second run preserves existing records and any edits we’ve made. I can open `/api/health` to show that the database is connected.”

Before Giovanni submits, add the YouTube link, include the slide deck in the ZIP, and exclude both `node_modules` directories and local environment files. Each teammate submits their confidential peer review separately.
