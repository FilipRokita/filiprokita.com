---
title: Crash Contour
summary: Road crashes and collisions in Poland, on an interactive map.
order: 3
type: Data Application
screenshots:
  - src: ../../assets/projects/crash-contour/cover.webp
    alt: Crash Contour showing a map of Poland with colored road segments, filters and a road ranking
    caption: Map and road ranking
  - src: ../../assets/projects/crash-contour/segment.webp
    alt: Crash Contour with one A4 segment selected, showing its event counts and a bar for every year
    caption: One segment, year by year
  - src: ../../assets/projects/crash-contour/showcase.webp
    alt: Crash Contour on a desktop with the road ranking, and a selected A4 segment with yearly counts on a phone
    caption: Desktop and phone
links:
  live: https://crashcontour.filrok.com
  github: https://github.com/FilipRokita/crash-contour
stack: [Python, FastAPI, PostgreSQL, Next.js, MapLibre]
decisions:
  - title: The domain does not know the framework
    text: Matching and statistics are plain Python in a domain layer, and the dependencies point inward. CI checks the layer boundaries with import-linter.
  - title: One API contract
    text: FastAPI generates the OpenAPI file, the frontend derives its TypeScript types from it, and CI checks that both are up to date.
  - title: Versioned imports
    text: Road geometry and yearly statistics share a dataset version. A failed update leaves the active one untouched, and the previous version stays for rollback.
  - title: No data is not zero
    text: A year without a reliable count is null, never zero. The map draws it dashed, so a gap is not read as zero.
---

Crash Contour is an interactive road safety map of Poland. Pick a year, or all years together, and switch between crashes, collisions and both to see where events were recorded along the surveyed national road network.

A ranking lists the roads with the most events, or the most per kilometre, and opens into the segments of a road. A segment shows its length, its counts, the split between crashes and collisions, the count for every year and the average daily traffic.

Search for a road such as A4, and copy the address to share the same year, filter and segment.
