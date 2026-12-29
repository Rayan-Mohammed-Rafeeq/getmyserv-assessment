# GetMyServ Service Providers Directory

A responsive directory for browsing fictional UAE business service providers. It was built for the GetMyServ Full-Stack Developer Intern technical assessment.

- Browse ten providers across Dubai, Abu Dhabi, Sharjah, and Ajman.
- Search by provider name, category, or city as you type. Combine search with a category, see the matching count, and clear both filters in one action.
- Read provider descriptions and locations on cards with initials-based avatars. The directory includes loading, API error with retry, and empty-result states.

## Stack and architecture

| Location              | Responsibility                                                                                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `frontend/`           | React, TypeScript, Vite, and Tailwind CSS. The browser fetches the provider list and applies search and category filters together. Category choices come from the API data. |
| `backend/`            | Node.js, Express, and TypeScript. A route delegates to a controller that returns an in-memory dataset. CORS permits the configured frontend origins.                        |
| `database/schema.sql` | PostgreSQL schema, equivalent sample rows, and a provider count by city.                                                                                                    |
| `docs/`               | Manual test scenarios and results, bug report, and demo script.                                                                                                             |
| `postman/`            | Importable collection for success and error responses.                                                                                                                      |

The root npm workspaces share one lockfile. TypeScript strict mode applies to both applications. ESLint checks source code and Prettier checks formatting.

## Local setup

Use Node.js 22.12+ on the 22.x line or Node.js 24+, with npm.

```sh
npm ci
npm run dev
```

Open [the directory](http://localhost:5173). The API listens at [http://localhost:3001/api/providers](http://localhost:3001/api/providers). Stop both processes with `Ctrl+C`.

The defaults work without environment files. To override them, copy the corresponding example and edit the values before starting the apps.

```sh
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

| Variable            | Workspace | Default                                       |
| ------------------- | --------- | --------------------------------------------- |
| `PORT`              | Backend   | `3001`                                        |
| `FRONTEND_ORIGINS`  | Backend   | `http://localhost:5173,http://localhost:4173` |
| `VITE_API_BASE_URL` | Frontend  | `http://localhost:3001`                       |

Separate allowed origins with commas and include their scheme and port. If you open the frontend via a different hostname or port, add that exact origin. Set `VITE_API_BASE_URL` before building when targeting another API URL.

## REST API

`GET /api/providers` returns `200 OK` and a JSON object with a `data` array of exactly ten providers. Each provider has an integer `id` and string values for `name`, `category`, `city`, and `description`.

```sh
curl -i http://localhost:3001/api/providers
curl -i http://localhost:3001/api/missing
```

The first request includes this provider object in the `data` array.

```json
{
  "id": 1,
  "name": "Cedarstack IT",
  "category": "IT Services",
  "city": "Dubai",
  "description": "Managed IT support, cloud migrations, and endpoint security for growing teams."
}
```

An unknown endpoint returns `404 Not Found` with `{"error":{"message":"Endpoint not found."}}`. Unexpected errors return `500 Internal Server Error` with the same error envelope and a generic message.

## PostgreSQL

With a PostgreSQL server running and your local connection configured, create a fresh database and load the script.

```sh
createdb getmyserv_assessment
psql -X -v ON_ERROR_STOP=1 -d getmyserv_assessment -f database/schema.sql
```

`GROUP BY city` groups the rows into one result per city. `COUNT(*)` counts the providers in each group. The sort puts the largest group first and uses city name ascending to break ties.

| City      | Provider count |
| --------- | -------------: |
| Dubai     |              4 |
| Abu Dhabi |              3 |
| Sharjah   |              2 |
| Ajman     |              1 |

## Tests and builds

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

The automated tests exercise search and category filtering and run the Express API on an ephemeral port to check its response, 404 handling, and CORS. Follow the five [manual test scenarios](docs/manual-test-cases.md) against the running directory. The [bug report](docs/bug-report.md) records the keyboard focus issue found and fixed during browser testing.

After building, run `npm run start -w backend` and `npm run preview -w frontend` in separate terminals once the dev servers are stopped. The frontend preview runs at [http://localhost:4173](http://localhost:4173).

## Postman

1. Start the API with `npm run dev` from the repository root.
2. In the Postman desktop app, select **Import** and open [service-providers.postman_collection.json](postman/service-providers.postman_collection.json).
3. Open **List providers** and select **Send**. Capture a screenshot showing the URL, the `200 OK` status, and the response body. Open **Test Results** and capture the assertions and their outcomes.
4. Send **Unknown endpoint** and capture the JSON response, `404 Not Found` status, and test results.
5. To run both requests together, open the collection menu, choose **Run collection**, and capture the summary if requested. Update the collection variable `baseUrl` if the API port differs.

The collection can also run in Newman while the API is up.

```sh
npx --yes newman run postman/service-providers.postman_collection.json
```

Local verification used Newman. Both requests and all six assertions passed. Use the Postman desktop app for the submission screenshots.

## Known limitations

- The API uses read-only sample data in memory. PostgreSQL is used for the SQL exercise.
- Search and category filtering run in the browser over the ten records. The API endpoint takes no filter parameters.
- The interface is in English. The sample names, descriptions, and businesses are fictional.

## AI assistance disclosure

OpenAI Codex generated and edited the initial implementation, sample data, SQL, tests, Postman collection, and documentation from the supplied assessment brief. Codex also ran the local build and verification commands, exercised the browser flows with Playwright, and diagnosed and fixed the focus bug. See the recorded scenarios and bug report for the scope of those checks.

The [three-minute demo script](docs/demo-script.md) outlines the walkthrough and where to discuss AI use.
