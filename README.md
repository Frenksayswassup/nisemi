# Nisemi

Travel planner prototype in Albanian and English. Flights come from Travelpayouts, tours from Viator and concerts from Ticketmaster when the keys are set; everything else is an estimate. Attraction photos come from Wikipedia / Wikimedia Commons (no key needed).

Attraction cards play a muted video when the mouse is over them or they get keyboard focus, with no play icon. On phones the card in the middle of the screen plays. Each attraction's video is a YouTube link (played in YouTube's own embedded player, only for videos whose owner allows embedding) or a link to an .mp4/.webm file such as a Wikimedia Commons clip, set in the admin panel with its credit. Without one, Pexels is tried (free key from https://www.pexels.com/api/, in `PEXELS_API_KEY`). Cards without a video slowly zoom their photo instead.

## Window seat view

The whole hero is the inside of an airliner cabin, made from real photos: a cabin photo with the seat and the window, whose glass has been cut out, and behind the glass a real wing and live satellite imagery with 3D terrain and scattered clouds sliding past (the city centre stays clear of clouds). Clicking a city button flies through a cloud to the new city. Under the city buttons: the city and country, the TIA → destination route with distance and flight time, altitude/speed/heading, "Shiko paketat" (scrolls to the packages) and Pause/Play. The motion stops when the window is scrolled out of view, and does not start at all for visitors who ask for reduced motion. Files: `public/window-seat.js` (component and settings), `public/window-seat.css`, `public/img/cabin.webp`, `public/img/wing.webp`.

Photos (both CC0, public domain, from Wikimedia Commons; credited on the page anyway):
- Cabin: "Plane Window (Unsplash)" by Angelo Abear, https://commons.wikimedia.org/wiki/File:Plane_Window_(Unsplash).jpg (glass cut out, edges faded)
- Wing: Hong Kong Airlines window view by Naha Mama Pavilionz, https://commons.wikimedia.org/wiki/File:HK_%E9%A6%99%E6%B8%AF%E8%88%AA%E7%A9%BA_HongKong_Airlines_window_view_sky_from_%E9%82%A3%E9%9C%B8%E6%A9%9F%E5%A0%B4_Naha_Airport_to_%E9%A6%99%E6%B8%AF%E5%9C%8B%E9%9A%9B%E6%A9%9F%E5%A0%B4_HKIA_January_2025_R12S_108.jpg (wing cut out, made neutral grey, airline logo and lettering removed)

- Map engine: MapLibre GL JS (free, open source), installed with npm and served from `/vendor/maplibre-gl`.
- Works without any key: satellite from Esri World Imagery, terrain from the AWS open elevation tiles. Keep the attribution line visible.
- For the live site, use your own satellite key (MapTiler or Mapbox, both have free tiers): edit `CONFIG.satellite.tiles` at the top of `public/window-seat.js`; the lines to paste are in the comments there.
- Your own cabin photo: cut the glass out (transparent), save it as WebP or PNG in `public/img/`, and set `CONFIG.photo` (file, pixel size and glass box) at the top of `public/window-seat.js`. `CONFIG.clouds: false` turns the clouds off.
- Viewpoints and country names per city are in `WSV` in `public/app.js`.

## Run

1. In VS Code: Terminal > New Terminal
2. `npm install` (first time only)
3. `npm run dev`
4. Open http://localhost:3000

Stop the server with Ctrl+C.

## Admin panel

Open http://localhost:3000/admin to see booking requests and to add and edit your packages, offers, events, attractions and destinations. It needs `ADMIN_PASSWORD=...` in `.env` first. Logins last 12 hours, and a server restart logs everyone out.

Everything is stored in `data/nisemi.db` (SQLite, built into Node 22.5 or newer). On the first start it is filled from `data/cities.js` and `data/seed.js`; after that those files are not read again. To start over from them, stop the server and delete the `data/nisemi.db*` files. Copy those files to keep a backup.

## Bookings: clients pay you, you choose hotel and tours

The page sends no client to Booking, Viator or flight sites any more.

- **Paketat** (admin): for each destination and level (Ekonomike, Mesatare, Komode) enter the hotel you choose, the tours you include and your price per person. With a price, that package shows your hotel, tours and "Çmimi ynë"; without one, it shows the automatic estimate, labelled as an estimate. Your tours also replace the tour list in the guides section.
- **Rezervo** (page): on every package. The client sends name, phone or WhatsApp, an optional email and note; city, level, dates, group size and the price they saw are filled in. Nothing is paid online.
- **Kërkesat** (admin, first tab, with the number of new requests): every request, with click-to-call phone numbers. Contact the client, confirm hotel, tours and price, take the payment by bank transfer or at the office, then set the status (E re, Kontaktuar, Konfirmuar, Paguar, Anuluar) and keep your own note. A request itself cannot be changed or created in the admin panel. The server log also prints a line for each new request.
- Protection: at most 6 requests per hour from one address, and a hidden field that catches automatic spam.
- The requests hold clients' names and phone numbers: keep `data/nisemi.db` private, and delete requests you no longer need.

## Keys

Put your keys in `.env` (see `.env.example`) and save. The server reloads them on its own. Never commit `.env`.

## Files

- `services/`: Travelpayouts, Viator, Ticketmaster, Pexels videos, Booking.com links and Wikipedia photo connections
- `server.js`: Express server and admin API
- `db.js`: database, starting content and checks on what the admin panel saves
- `data/cities.js`, `data/seed.js`: starting content for a new database
- `views/index.ejs`, `public/app.js`, `public/style.css`: public page
- `views/admin.html`, `public/admin.js`, `public/admin.css`: admin panel
