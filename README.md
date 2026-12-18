# For My Sweet Man — Birthday Website

A responsive, single-page birthday scrapbook made with plain HTML, CSS, and JavaScript.

## Run locally
1. Extract the ZIP.
2. Open the `for-my-sweet-man` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Personalize before sharing
- **Photos:** Add your pictures to `assets/images/`. In `index.html`, replace each `.photo-placeholder` block with an image, for example:
  `<img class="memory-photo" src="assets/images/our-photo-1.jpg" alt="A favorite memory">`
  Then add this CSS rule to `styles.css`:
  `.memory-photo { width:100%; height:260px; object-fit:cover; display:block; }`
- **Music:** The birthday page already uses `assets/audio/The 1975 - About You (Official).mp3`. The love button starts playback; the music toggle can pause or resume it. Browsers require a tap before audio can start.
- **18 things:** Edit the `reasons` array near the top of `script.js`.
- **Letters:** Edit the `letters` object in `script.js` to make the notes more personal.
- **Final letter:** Edit the `.final-copy` and `.final-signoff` text in `index.html`.

## Publish
You can host the folder with GitHub Pages:
1. Create a new public GitHub repository.
2. Upload the contents of this project (make sure `index.html` is at the repository root).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site and open the provided URL.

The site is public when published. Share the link privately with Mazen if you want the surprise to feel just for him. A public GitHub Pages URL is not password-protected, so avoid adding private or sensitive information.
