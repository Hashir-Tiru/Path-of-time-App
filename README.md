# KĀLA CHAKRA — v106

A browser-based PWA for exploring natural time cycles and the KĀLA / KĀLI journey framework.

## v103 changes
- KĀLI Death Moment yearly configuration now uses the coordinates and IANA timezone resolved from the entered experience location. It no longer requires the separate Current Location setting merely to calculate the Death Moment's yearly position.
- The Current Energy Reading now degrades gracefully: if one cycle layer fails, available Day, Month and Year layers are still shown with a clear explanation.
- Daily, lunar, yearly, Jupiter and Saturn wheel labels receive a larger centered SVG viewport to reduce clipping at the left and right edges.
- Birth Moment and Death Moment accept typed dates as `DD/MM/YYYY` and typed times as `HH:MM AM/PM` (24-hour `HH:MM` is also accepted). Calendar and clock pickers remain available as fallback controls.
- Saved dates and times continue to use canonical ISO date and 24-hour time strings internally, preserving existing stored data.

## Files
- `index.html` — application
- `sw.js` — service worker and offline app-shell caching
- `manifest.webmanifest` — PWA manifest
- `images/` — app illustrations
- `icons/` — PWA icons
- `tests/` — calculation regression tests

## Local test
For best results, serve the folder through a local web server rather than opening `index.html` directly with `file://`. Some browsers block geocoding requests from local files.

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.


v103 includes a targeted fix for combined Energy Weather needle labels and clearer separation of current-location persistence from subsequent panel rendering. The KĀLI yearly snapshot continues to use the Death Moment location.


## v103 date/time entry
- Date fields accept eight digits in DDMMYYYY order without separators (for example 18111984); separators remain accepted.
- Time fields accept compact numeric input followed by A or P (for example 555p = 05:55 PM, 5a = 05:00 AM), as well as HH:MM AM/PM and 24-hour HH:MM.
- Valid entries are formatted on blur. Calendar/clock fallback buttons remain hidden unless validation fails.


## v103 picker visibility fix
- Calendar and clock fallback controls remain hidden while text entry is valid. The hidden state is enforced in CSS and they appear only after date/time validation fails.


## v103 refinements
- Date entry now inserts `/` automatically as DD/MM/YYYY is typed.
- Time entry inserts `:` automatically; a single-digit hour is zero-padded, and A/P selects AM/PM. Compact input such as `555p` is still accepted.
- Fixed the Jupiter/Saturn weather update exception caused by referencing the wrong birth-record variable.
- Explicitly pass the selected long-cycle type to the wheel renderer, preventing a stale Yearly wheel from remaining visible.
- Jupiter wheel labels identify ordinal years 1–12; Saturn labels identify each 2.5-year interval.


## v106 date-entry refinement
- Birth Moment and Death Moment date fields use the same digit-first DD/MM/YYYY mask. Slashes are inserted automatically while typing, with caret position preserved across the day, month and year segments.
- Calendar and clock buttons remain visible as optional alternatives instead of appearing only after a validation error.
- Date/time placeholders are concise and shown inside the fields; redundant format instructions are not displayed.
- The same input behavior is shared by Birth Moment and Death Moment.


## v106 wheel-state fix

Fixed the saved Birth Moment timezone reference in the individual Jupiter/Saturn Energy Weather renderer. The renderer now completes its age calculation and redraws the selected long-cycle wheel instead of failing and leaving the previously rendered wheel visible.
