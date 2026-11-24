# Canbury Gardens · Sound Walk

A no-dependency, full-screen park guide. The illustrated map is the landing/menu screen. Select a scene marker to reveal its details directly over the map, with a top-to-bottom drop animation and no card. Choose **ESC · Back to map**, click outside the details, or press Escape to return to the map.

## Preview

Open `index.html` in a browser or use VS Code Live Server.

## Map and illustrations

- The full-screen map artwork is `images/Image (2).jpeg`.
- Scene markers and their detail images use `images/Image (1).png`, `images/Image (3).png`, `images/Image (4).png`, and `images/Image (5).png`.
- Point 01 uses the gallery arrows to browse `images/Image (1).jpeg`, `images/Image (3).jpeg`, `images/Image (4).jpeg`, `images/Image (5).jpeg`, and `images/Image (8).jpeg`.
- Point 01 includes `audio/Brewsmiths Cafe_9720.mp4` in its sound menu.
- Point 03 uses its gallery arrows to browse `images/Image (9).jpeg`, `images/Image (10).jpeg`, `images/Image (11).jpeg`, and `images/Image (12).jpeg`.
- Point 03 includes `audio/canbury1.mp4` in its sound menu.
- Selecting point 02 opens a photo gallery with arrow buttons to switch between `images/Image (6).jpeg` and `images/Image (7).jpeg`; left/right keyboard arrows work too.
- Point 02 also shows a repeating white swan animation along the bottom edge while its details are open, using the transparent cutout in `images/white-swan-transparent.png`.
- Point 04 has gallery arrows to switch between `images/2.jpeg` and `images/1.jpeg`.
- Point 04 includes the bundled `audio/canbury2.mp4` track in its sound menu.
- Point 02 includes the bundled `audio/Thames Reach_4700.mp4` track, selectable in its sound menu.
- The white canvas background has been removed from the scene PNGs; enclosed white details, such as the swan, are preserved.
- Edit each scene's title, description, and image in the `places` object at the top of `script.js`.
- To move a point, edit the inline style on its `.map-pin` button in `index.html`. `--x` moves it horizontally on desktop (0% left, 100% right); `--y` moves it vertically (0% top, 100% bottom). For example, change `--x: 54%` to `--x: 48%` to move it left. Adjust `--mobile-x` and `--mobile-y` separately for small screens.

## Audio

The browser generates soft white noise when the visitor presses Play. Visitors can also add audio recordings from their device and choose one from the sound menu. Selected recordings stay in the current browser session and are not uploaded.

To include a track for every visitor:

1. Create an `audio` folder beside `index.html` and put a supported file such as `river.mp3` inside it.
2. Add an option to the `#sound-select` menu in `index.html`:

   ```html
   <option value="river" data-audio-src="audio/river.mp3">River ambience</option>
   ```

3. Open the site through Live Server or a local web server so the audio file can be loaded.

Bundled tracks are part of the website; recordings chosen with **Add my recordings** remain local to the visitor's browser session.
