# KALA CHAKRA v66 — Repair notes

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
- Extracted the original Week and KALI spiral PNGs byte-for-byte into `images/`.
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
