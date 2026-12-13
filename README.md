# Card Scanner

A phone web app for cataloging Magic: The Gathering and Disney Lorcana cards. Point the camera at a card, it reads the name, looks the card up, and files it in your collection.

## Use it
1. Open the app on your phone (GitHub Pages for this repo) and add it to your Home Screen.
2. Pick **Magic** or **Lorcana**, then **Start camera** (or **Type a name**, or **Take a photo instead**).
3. Each scanned card goes into the current storage place (box, binder). Tap a card to change printing or foil, move it, or remove it. **Undo** takes back the last scan.

## What it does
- **Collection**: filters, search, storage places, multi-select to move or remove cards.
- **Decks**: import a deck list or precon, see which cards you own and where they are, copy a pull list, rebuild a deck from your collection.
- **Backup**: the app reminds you to back up after many new cards. Save a file, copy as text, or share it to Claude. Import brings a backup back.
- **Offline**: the app opens without a connection. Cards scanned offline are filed by name and filled in when you are back online.

## Data
- Everything is stored on the phone (IndexedDB). Nothing is uploaded. Clearing the browser's site data deletes your collection, so keep backups.
- Card data: Scryfall API (Magic) and Lorcast API (Lorcana). Text reading: Tesseract.js.

## Files
- `index.html`: the whole app.
- `sw.js`: offline support (app files network first, libraries cached).
- `lorcana-decks.json`: Lorcana precon lists.
