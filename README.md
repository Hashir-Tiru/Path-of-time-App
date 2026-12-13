# KALA CHAKRA PWA — Test Build v70

## Current Energy Weather yearly rule
The yearly wheel is a calendar calculation and does not require a Birth Moment. It reads the current local date from the selected Panchanga location, finds the most recent Maha Shivaratri (Krishna Chaturdashi prevailing at local Nishita Kaal), finds the immediate following New Moon, and starts Cycle 1 — Muladhara Ascending at the exact Tithi 30 → Tithi 1 boundary.

## Location workflow
1. Open Birth Moment → Current location for Panchanga / Energy Weather.
2. Enter a place and select Find coordinates, or use device location.
3. Verify latitude, longitude and IANA timezone.
4. Select Save current location. This does not require birth date, birth time, birthplace or calculating a Birth Imprint.
5. The saved current location is used independently for the current yearly Energy Weather and for personal calculations that need Panchanga location.

The standalone geocoder uses OpenStreetMap Nominatim and requires an internet connection. Device geolocation requires browser permission and a secure context (HTTPS or localhost).

## v70 source changes
- Astronomy Engine rise/set calls now pass `Astronomy.Body.Sun` rather than a string body name.
- Current yearly snapshot explicitly selects the latest annual Maha Shivaratri → following New Moon anchor relative to today's local date.
- Current Energy Weather no longer depends on a saved Birth Moment.
- Added an independent Save current location action so location can be saved without completing Birth Imprint.
- Yearly calculation errors identify the specific year/location calculation failure rather than silently substituting Cycle 1.

## Verification
All inline JavaScript blocks pass Node syntax checks; ZIP integrity passes. Live Astronomy Engine/browser Panchanga output still requires runtime verification.


## v73 changes
- Birth Moment and Current Location are presented as separate sections with independent action buttons.
- Current Location accepts a nearby city, state and country; coordinates and IANA time zone are resolved automatically and stored for Panchanga / Energy Weather.
- Internal coordinate and time-zone fields are hidden from the normal interface.
- Service-worker cache version updated to v73.
