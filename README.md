# MovieScore

MovieScore is a MERN web app for browsing movies, sharing ratings and reviews, and saving movies to a watchlist. The catalog supports title search, genre filtering, and adding, viewing, editing, and deleting movies.

## Run locally

Use Node.js 22 or later, npm, and either a running local MongoDB instance or a MongoDB Atlas database.

In one terminal at the repository root:

```sh
cd backend
npm ci
cp .env.example .env
npm run seed
npm start
```

The example configuration uses the local `moviescore` database. For Atlas, set `MONGODB_URI` in `backend/.env` to the connection URI for your demo database before running the seed and starting the server. Keep this file out of Git. The seed adds six movies across five genres and preserves existing records with the same title and year. The API listens on port 5000 by default. Open [API health](http://localhost:5000/api/health) to confirm MongoDB is connected.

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

React Router handles navigation. Axios sends catalog requests to the Express API under `/api`. The movie router uses the Mongoose `Movie` model to read and write documents in MongoDB. The review router and `Review` model are present. Account integration supplies the referenced `User` model and authenticated request user required by the review routes.

## Team roles

| Teammate | Contribution |
| --- | --- |
| Giovanni Fruscella | Movie pages, movie routes and model, and movie presentation |
| Cole Anderson | Review interface, review routes and model, and review presentation |
| Grayson Mueller | Login, registration and watchlist pages, account routes and User model, and account presentation |
| Dominic Tenga | Shared styling, Express setup, MongoDB connection and seed data, README, and design presentation |

## Presentation

YouTube link pending team recording.

### Dominic’s slides and speaker notes

**Slide 1 — Browsing the catalog**

- Search by title and filter by genre.
- Scan movie cards for title, genre, and year.
- Open a movie for its description and catalog actions.

*Speaker notes (~45 seconds).* “I worked on the shared styling. From Browse, I can search for Arrival or narrow the list to Sci-Fi. The cards show the same three details so they're easy to scan, and opening a title gives me the description and edit and delete actions. The catalog grid adjusts as the screen gets narrower, and the controls have visible focus states for keyboard navigation.”

**Slide 2 — Running the demo locally**

- Express connects to MongoDB before listening.
- Axios calls the Express routes under `/api`.
- The seed script adds six demo movies across five genres.

*Speaker notes (~45 seconds).* “I set up the Express server and MongoDB connection. The server reads the connection URI from its environment and waits for MongoDB before accepting requests. When the Browse page loads, Axios calls the movie endpoint and Mongoose reads the movie documents. The seed gives us enough titles and genres to show both filters, and rerunning it preserves matching entries.”

Before Giovanni submits, add the YouTube link, include the slide deck in the ZIP, and exclude both `node_modules` directories and local environment files. Each teammate submits their confidential peer review separately.
