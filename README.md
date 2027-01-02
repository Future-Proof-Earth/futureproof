# Futureproof Project

This project consists of a React frontend (client) and an Express backend (server).

## Prerequisites
- [Node.js](https://nodejs.org/) (v22.13 or newer, which the tests need)
- [Yarn](https://yarnpkg.com/) (v1 or v3+)

---

## Running the Client (Frontend)

1. Open a terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   yarn install
   ```
3. Start the development server:
   ```bash
   yarn dev
   ```
   npm works in place of yarn. On Debian-based systems `/usr/bin/yarn` may be `cmdtest`, an unrelated tool.
4. The app will be available at the URL printed in the terminal (usually [http://localhost:5173](http://localhost:5173)).

### Tests

Run these from `client`:

```bash
npm test                          # unit and component tests
npx playwright install chromium   # once, before the first browser run
npm run test:e2e                  # browser tests, against a production build
```

---

## Running the Server (Backend)

1. Open a new terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   yarn install
   ```
3. Start the backend server:
   ```bash
   yarn start
   ```
   > If there is no `start` script, use:
   > ```bash
   > node server.js
   > ```
4. The backend will run on [http://localhost:3000](http://localhost:3000) by default.

---

## Project Structure

- `client/` — React + Vite frontend
  - `src/components/scroll/` — the scroll-driven scene component and shared SVG drawings
  - `src/components/scenes/` — one scene per illustration: what each step shows, and where it sits on wide and phone screens
  - `src/pages/FutureProofingGovernance.jsx` — the introduction to the three reforms. Each reform has its own article and scene: `Composition.jsx`, `ContinuousDelivery.jsx` and `DataDriven.jsx`
  - `src/pages/Home.jsx` and `Tools.jsx` — the argument in short, and the list of demos. Name no politicians or real parties as examples on either
  - `src/components/ReformLoop.jsx` — the loop that joins the three reforms
  - `src/data/narrativeFacts.js` and `articles.js` — the Narrative Shift fact sheet, and the versions that may only use facts from it
  - `src/data/wealthTaxQuestions.js` — the Decision Explorer questions. It holds questions only, never answers
  - `src/data/tarrow.js` — the invented country in Vote by Policy: its policies, its parties and the stored averages. After changing a policy position, run the unit tests and copy the averages they report
  - `src/utils/electorate.js` — the Vote by Policy model: how voters are made and how each way of deciding counts them. The results text in `CountryResults.jsx` depends on which way wins, and a unit test fails if that changes
  - `src/utils/crowd.js` and `src/components/VoterCrowd.jsx` — the crowd of dots: who stands where, and the drawing. A change in keenness must only change who votes, never what anyone wants
  - `src/components/scenes/crowdSteps.js` — the crowd's story in the composition article. Its captions make claims about one invented country, and a unit test checks them
- `server/` — Express backend API

---

## Notes
- The frontend does not call the backend, so the client runs on its own.
- You may need to set up environment variables for advanced features (see code for details).

---

## Deployment
- To build the frontend for production, run `yarn build` in the `client` directory.
- Merging to `main` deploys `client/dist` to https://future-proof.earth through GitHub Pages (`.github/workflows/deploy.yml`). The unit and browser tests run first, and a failure stops the deploy. Pull requests run the same tests without deploying. The backend is not deployed.
- Every route needs an entry in `client/src/pages.js`. The build writes an HTML file from it, with the page's title and description. Without one, direct links to the route return 404.
- The build also writes `404.html`, which GitHub Pages serves for any unknown address.
- `client/public/share.png` is the picture shown when a link is shared. `npm run share-image` redraws it from the Decision Explorer questions.
- `client/src/pages/Privacy.jsx` must match what the site does. Update it when adding a form, an embed, analytics or any other outside service.
