# KĀLA CHAKRA v106 — Testing

## 1. Input formats
- Birth date: type `18/11/1984`; verify it is accepted and stored as the same date.
- Birth time: type `05:55 PM`; verify it is accepted.
- Also test 24-hour time such as `17:55`.
- Death Moment date/time: repeat the same tests.
- Enter an invalid date such as `31/02/1984`; the form should explain the expected format and offer the calendar picker.
- Enter an invalid time such as `17:75`; the form should explain the expected format and offer the clock picker.
- Use the calendar and clock fallback controls; the selected values should return to the text-entry format.

## 2. Birth Moment
- Submit a valid Birth Moment and confirm it saves.
- Confirm the Birth Moment wheels and available configuration details still render.
- Confirm existing saved records in ISO format populate as `DD/MM/YYYY` and `HH:MM AM/PM`.

## 3. Current Energy Reading
- With a valid Current Location saved, open Current Energy Reading.
- Confirm the combined reading renders.
- If a calculation layer is unavailable, confirm available layers remain visible and an explanation is shown instead of a blank panel.

## 4. KĀLI — Death Moment
- Enter a past date, time and a valid experience location (for example, Kochi, Kerala, India).
- Submit with a Current Location saved and verify the Death Moment result and wheels.
- Repeat after clearing Current Location (if testing in a disposable browser profile). The Death Moment yearly configuration should use the experience location and should not require the Current Location setting.
- Confirm the saved Death Moment retains its coordinates, timezone and place label.

## 5. Wheel layout
- Check Year, Jupiter and Saturn wheels at desktop and mobile widths.
- Confirm outer chakra labels are not clipped on either side.
- Check needle text and arrowheads remain legible.

## 6. PWA / offline
- Deploy over HTTPS or serve locally over HTTP.
- Reload after the service worker activates; confirm the app shell and local images load.
- Astronomy calculations still require the Astronomy Engine library; test both connected and unavailable-network behavior.

## Scope note
This package has had static JavaScript syntax and ZIP integrity checks. These do not replace real-browser testing of astronomical calculations, external geocoding/timezone services, mobile pickers, or PWA installation.


## v103 regression notes
- Fixed combined-wheel needle label rendering: labels now use the measured midpoint coordinates and bounding box calculated for each needle.
- A successful current-location save is no longer reported as a failed save if a weather panel encounters a display error.
- KĀLI yearly configuration uses the Death Moment location override.


## v103 date/time entry
- Date fields accept eight digits in DDMMYYYY order without separators (for example 18111984); separators remain accepted.
- Time fields accept compact numeric input followed by A or P (for example 555p = 05:55 PM, 5a = 05:00 AM), as well as HH:MM AM/PM and 24-hour HH:MM.
- Valid entries are formatted on blur. Calendar/clock fallback buttons remain hidden unless validation fails.


## v103 picker visibility fix
- Calendar and clock fallback controls remain hidden while text entry is valid. The hidden state is enforced in CSS and they appear only after date/time validation fails.


### v103 checks
- Type a date as `18111984`; confirm it formats live as `18/11/1984`.
- Type a time as `555p`; confirm it formats as `05:55 PM`. Also test a one-digit hour and an A suffix.
- Open Jupiter and Saturn after saving a Birth Moment; confirm each redraws its own long-cycle wheel rather than retaining the Yearly wheel.
- Confirm Jupiter labels show ordinal years and Saturn labels show 2.5-year spans.


## v106 manual date-entry checks
- In both Birth Moment and Death Moment, type `18111984` continuously; it should display `18/11/1984` without moving the caret into the wrong segment.
- Continue typing the four year digits; confirm the year remains intact as `1984`.
- Confirm Calendar and Clock buttons remain available even while the text fields contain valid entries.
- Repeat on desktop Chrome and mobile Chrome.


## v106 Jupiter/Saturn wheel regression

- Save a Birth Moment with a valid IANA timezone.
- Open Jupiter, then Saturn, then Jupiter again; confirm each wheel and its labels/position correspond to the selected cycle.
- Return to Current Energy Reading and confirm the combined wheel is shown, not the last individual wheel.
- Repeat with no saved Birth Moment; each individual tab should show its own explanatory state without a JavaScript error.


## Image resilience (v106)
- Confirm the Week page image loads from `images/week-cosmic-low.jpg`.
- Confirm the KĀLI transformation image loads from `images/kali-spiral-low.jpg`.
- For fallback testing, temporarily rename the corresponding JPG in a local copy; the image should still render from its embedded data fallback. Restore the filenames before deployment.
