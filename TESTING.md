# KĀLA CHAKRA v66 — Repair notes

## Corrections in this build
- Fixed solar-event selection: sunrise searches forward from local midnight; sunset searches forward from local noon. The previous v65 implementation searched forward from midnight for both, so it returned sunrise for both requests and produced an invalid Nishita midpoint.
- Fixed yearly error classification: a calculation diagnostic containing the word “location” is no longer mislabeled as a missing-location error.
- Retained strict yearly-model validation; invalid month counts or Adhika classifications remain visible as calculation errors rather than falling back to a fabricated chakra state.

## Regression tests required in browser
1. At the selected location, verify the Maha Shivaratri night's sunset and following sunrise are on the correct local dates and sunset < Nishita midpoint < sunrise.
2. Verify the 2014 anchor against the supplied reference: 1 Mar 2014 13:30 IST.
3. For Death Moment 28 Feb 2014 10:36 IST, verify Jupiter Year 1 begins at that 2014 anchor.
4. Verify the active yearly model contains 12 chakra states and correctly pairs each Adhika Masa with its following Nija Masa.
5. Verify the UI reports “calculation unavailable” for an Adhika validation error, not “location required.”

Static syntax and archive checks do not prove astronomical runtime correctness.


## v71 performance and theory update
- Extracted the original Week and KĀLI spiral PNGs byte-for-byte into `images/`.
- Images now use separate files with `loading="lazy"` and `decoding="async"` so they are not embedded in the initial HTML payload.
- Added `Mind` to the Ajna / Father row in the Seven Chakras — Twelve Temporal States table.
- Updated service-worker cache name to `kala-chakra-pwa-v71`.
- Personal transformation calculations and theory content otherwise remain unchanged from v70.


## v72 location-form checks
1. Confirm Birth Moment and Current Location are separate sections.
2. Save a current location using a city, state and country (for example, Dubai, United Arab Emirates).
3. Confirm the status shows the resolved city and IANA time zone; no manual coordinates or time-zone entry should be required.
4. Confirm changing the current location updates Energy Weather but does not overwrite the stored birth date, time, birthplace or birth time zone.
5. Test with network access because city geocoding and coordinate-based time-zone lookup use external services.
6. Confirm offline PWA loading still works after the app shell and images have been cached.


## v78 regression checks
- Birth Moment persists before optional yearly Panchanga validation.
- Day and lunar birth imprint render if yearly anchor validation fails.
- Jupiter and Saturn read the saved Birth Moment independently of yearly validation.
- Current Location uses the guarded shared storage adapter.
- Existing Death Moment storage key and personal compression logic are preserved.

## v78 integral regression checks
- Annual anchor records reuse the exact following New Moon found from the Maha Shivaratri candidate.
- New-Moon search does not rediscover the conjunction when called from an instant immediately after the boundary.
- Annual anchor interval is checked for a plausible lunisolar-year duration before month iteration.
- Month iteration must reach the exact next annual anchor; diagnostics report dates and durations on failure.
- Twelve/13-month and Adhika Masa validation remains in place.
- Current Energy Weather still uses the same yearly snapshot/model path.
- Birth Moment persistence, Current Location persistence, Jupiter/Saturn age progression, KĀLI theory, Death Moment and PWA assets remain unchanged.

## v78 loading-feedback checks
- Birth Moment submit shows a rotating indicator and disables duplicate submissions while saving/calculating.
- Birth Moment button returns to its original label after success, validation failure, or calculation error.
- Death Moment submit shows a rotating indicator and disables duplicate submissions during processing.
- Death Moment button returns to its original label after success or any early validation/calculation return.
- Loading UI yields two animation frames before synchronous calculation so the spinner can render.
- Existing save keys, calculation functions, result rendering and other app flows are unchanged.

## v78 fix
- Restored the shared withSubmitProgress helper required by both Birth Moment and Death Moment handlers.
- Confirmed the helper is defined before either submit flow invokes it.

## v78 image and page-loading checks
- Week page uses optimized low-resolution image asset.
- Transformation Algorithm uses optimized low-resolution spiral image asset.
- Explore personal Transformation Algorithm link shows a page-level loading overlay before rendering.
- Transformation Algorithm tab shows a page-level loading overlay before rendering.
- Existing Birth/Death Moment submit spinner helper remains present.
- Original full-resolution PNG assets remain in the package as source-preservation copies.

## v81 targeted regression checks
1. Open the Transformation Algorithm tab with no Death Moment saved: the general theory and spiral image should appear without a loading overlay.
2. Save a Death Moment, then return to the general Transformation Algorithm tab: it should still open immediately and should not display or calculate the personal timeline.
3. Select “Explore personal Transformation Algorithm →”: the loading overlay should appear, the personal starting-point panel should populate, and the compression tables/date ranges should be generated.
4. Reload the app with a Death Moment already saved: opening the general tab must remain immediate; the Explore action must still load the personal timeline.
5. Save or update a Birth Moment: it must not automatically trigger personal compression calculations.
6. Confirm the saved Death Moment remains present in the Death Moment form and that its separate cycle-configuration display is unchanged.
7. Confirm daily, lunar, yearly, Jupiter, Saturn, Week, Energy Alignment, and the general KĀLI theory content remain unchanged.
