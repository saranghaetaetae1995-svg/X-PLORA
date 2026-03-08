# XPLORE-1.0

A prototype **Xplora India** travel planner website built with HTML, CSS, and JavaScript.

## Features

- Automatically populated list of famous Indian destinations (historical sites, beaches, hill stations, adventure spots, horror locations, and more)
- Search bar to look up places by name or location; results drive recommendations and packages
- Detailed descriptions, real images, distance calculation based on user location, and budget estimation per site
- Dynamic categorization and filtering with remembered preferences via localStorage
- Package recommendations generated from the same dataset, with randomized pricing and durations
- Prototype booking/itinerary builder with fake payment form (accepts 16‑digit Visa/RuPay‑style card numbers) available only on individual destination detail pages
- Printable payment receipt after booking
- Clickable destination cards open a **details page** showing full description, distance, booking form, existing reviews, and ability to add a new review/rating
- Search bar falls back to online data (Wikipedia summary) when no local match is found
- Dark-themed horror section showcasing haunted/mysterious locations with backstories (now on its own `horror.html` page; the home page no longer displays these spots). A toggle on the home page can also filter everything down to horror only in a creepy mode.
- Toggle button to hide everything except horror places and apply a chilling “haunted mode” theme
- Completely redesigned UI: new color palette, responsive grid layouts, improved header/navigation, and modern typography
- Fully client-side prototype – no server code required

## Usage

1. For the modern React/Bootstrap interface, open `react.html` in a browser; this version mimics a MakeMyTrip-style layout with cards, modals, and live filtering.
2. The original `index.html` remains available as a simpler static fallback.
3. Allow location access to see distances to destinations.
3. Use category buttons or navigation links to explore different sections; the search bar is available on the home, horror and details pages and can even pull summaries from Wikipedia when a term isn't in the built‑in list. A small button on the horror page allows quick return to the home screen.
4. Fill out the booking form to generate a sample itinerary and mock payment.

Feel free to modify images, styles, and data as needed — this is a starting point for a more complete travel application.