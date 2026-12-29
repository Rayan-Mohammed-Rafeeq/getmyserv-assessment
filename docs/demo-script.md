# Three-minute demo script

Before recording, start both apps with `npm run dev`, import the collection into Postman, and prepare a PostgreSQL terminal with the schema loaded. Keep the directory, Postman, terminal, and test documents easy to switch between. Use the script as a guide and describe your own review and testing experience accurately.

## 0:00–0:25 · Introduction

“Hi, I’m [name]. This is my GetMyServ technical assessment, a directory for browsing business service providers across the UAE. The listings are fictional. Each card shows a provider’s initials, name, service category, city, and a short description. The frontend uses React and TypeScript, and the provider list comes from an Express API.”

## 0:25–1:10 · Directory and filters

“On the first load we have ten providers. I’ll type `cEdArStAcK` to show that the name search works with mixed case. It also checks category and city. Now I’ll clear the search, enter `Dubai`, and pick **IT Services**. The directory shows Cedarstack IT because it matches both conditions. The result count updates as I type.

“If I enter `zz-no-provider`, I get a message with zero matches. **Clear filters** restores the ten cards and returns focus to the search box. Here’s the same directory at a mobile width. The filters and cards stack in one column.”

## 1:10–1:45 · Express and Postman

“In Postman I’m sending a GET request to `/api/providers`. The response has status 200 and a `data` array. Here are the checks for ten providers, unique IDs, and the required fields. Now I’ll send a request to an unknown route. That returns 404 with a JSON error message. The Express controller reads the sample data from memory, so the directory runs without a database.”

## 1:45–2:13 · SQL

“The SQL file defines the providers table and inserts the same ten rows. The query groups the rows by city and uses `COUNT(*)` to count providers in each group. It sorts by count descending, then city name for ties. The output is Dubai with four, Abu Dhabi with three, Sharjah with two, and Ajman with one.”

## 2:13–2:42 · Tests and bug report

“The test document covers the initial list, mixed-case search, category filtering, both filters together, and recovery from zero matches. One bug found in browser testing was that clearing filters removed the focused button and left focus on the page body. The fix moves focus to the search input. The retest checked that the results, filter values, and focus all reset correctly.”

## 2:42–3:00 · AI disclosure

“I used OpenAI Codex to generate and refine the application, sample data, SQL, tests, and documentation. Codex also ran the local verification and browser checks and fixed the focus issue. The README records that assistance. Thanks for watching.”
