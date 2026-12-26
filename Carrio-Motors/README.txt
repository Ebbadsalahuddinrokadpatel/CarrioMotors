CARRIO MOTORS - Frontend-Only Luxury Automotive Website

SETUP
1. Open the "Carrio-Motors" folder in Visual Studio Code.
2. Install the "Live Server" extension (publisher: Ritwick Dey) from the Extensions view.
3. Right-click index.html and choose "Open with Live Server", or use the Live Server status-bar button.
4. The website should open at http://127.0.0.1:5500/ (or a similar local address).

IMPORTANT: The jQuery AJAX inventory loader requests js/cars.json. Browsers commonly block local AJAX requests when index.html is opened directly with file://. Live Server is required for AJAX to work correctly.

FEATURES
- Responsive premium single-page dealership design
- 84 cars across 7 brands, loaded through jQuery $.ajax() from js/cars.json
- Brand and category filtering, search, sorting, and detailed Bootstrap modal
- Animated statistics, scroll reveals, navigation interactions, finance calculator
- Local browser visitor counter (not a real global counter)
- Geolocation permission request for the bottom ticker
- Frontend-only contact form validation
- Warranty, finance, gallery, testimonials, footer and back-to-top content

ASSETS
The project uses remote Unsplash and Wikimedia image URLs plus a remote cinematic MP4 sample. An image poster remains available if the video cannot load.
To use local video assets, place a file at assets/videos/hero-video.mp4 and replace the remote <source> in index.html with that path.
Optional local brand and gallery files can be placed in the matching assets/images subfolders.

DEMO DISCLAIMER
Warranty and financing information is clearly sample/demo information only. The visitor counter is stored in browser localStorage. The contact form only validates and displays a frontend success message; it does not send email.
