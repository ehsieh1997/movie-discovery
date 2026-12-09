# Movie Discovery

A small React + TypeScript app that fetches movies from TMDB's `/discover/movie` endpoint and shows them in a responsive card grid.

## Run it

```bash
npm i && npm start
```

Other scripts: `npm test` (Vitest), `npm run build` (type-check + production build).

## What it does

- **Fetch:** retrieves movies from page 1 of `/discover/movie`
- **Filter:** genre via `with_genres` (defaults to Science Fiction)
- **Sort:** popularity, rating, newest, or title via `sort_by`
- **Card:** poster image, title, rating badge, and release year. Overview is shown on hover/focus.
- **Extras:** responsive grid, filter/sort/layout controls, and a "rating mosaic" layout where movies rated 7.5+ get a 2x2 card

## Design decisions

- Filtering and sorting happen on the server
- Endpoint access notes
  - Sorting by `vote_average` alone returns obscure titles with a few perfect votes, so rating sorts also send `vote_count.gte=500`. This was decided somewhat arbitrarily so could be changed if a better value 
  - Every request sends `primary_release_date.lte=<today>` to filter out unreleased titles
  - `include_adult=false` to ensure clean content for the scope of this project
- Genre list is hardcoded instead of fetched from `/genre/movie/list` because changes are not expected in this dataset

## API key

The key from the assignment needs to be manually set in `.env` (for the variable `VITE_TMDB_API_KEY`)

## Extension Examples

- **New filter** (e.g. release year)
- **New sort:** add an entry to `SORT_OPTIONS`
- **Pagination:** add `page` to `DiscoverParams`

## AI Tools Used

Free version of Claude (Anthropic) was used to plan the architecture, draft and review code, write tests, and write documentation. All generated code was reviewed and adjusted by me.

