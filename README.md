# Papa's Communication Board

A bilingual, landscape-first communication board for an iPad. Tap cards to combine selected concepts. Swipe or tap large arrows to navigate; tap Back to switch categories. All scripts and media run locally in the browser.

## Run locally

Open `index.html` in a browser or serve the directory with `python -m http.server 8000`.

## Personalize

On the home screen, choose **Family cards** to add names and photographs. Personal data is stored in this browser's device storage and is never uploaded to the public repository. Device storage can be removed by clearing website data, so keep copies of the original family photos.

Generic vocabulary is in `cards.js`. `assets/` contains the channel logos and communication illustrations, including generated sample photographs of places, bed positions, and body regions. The people in the illustrations are fictional. The media manifests record logo origins and illustrative asset provenance. The board can run without audio. After visiting online, the service worker caches the application and image cards for offline use.

## Publish

GitHub Pages serves the root of the main branch. All paths are relative so it works from a project subdirectory.
