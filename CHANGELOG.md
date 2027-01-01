# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

- Redesigned the whole interface as a printed sticker album: flat inks, halftone, numbered die-cut slots, and stickers that land in place when marked.
- The home page is now an album whose pages turn with the scroll and show real progress; group tabs double as navigation and per-group counters.
- PDF exports, reset, and language are now reachable on every screen size (they were hidden below 1280 px).
- Self-hosted fonts and flags; removed Google Fonts from the page and the CSP.
- Corrected the group-stage match count (72, not 48) and the round-of-32 description; removed the "Panini Official" label and added a non-affiliation notice.
- Switching sections now returns to the top of the page.
- Translated repository documentation and contribution templates into English.
- Refreshed hosted-instance security audit notes and test-count documentation.
- Migrated the CSS build to Tailwind CSS 4: the theme now lives in `tailwind.input.css`, and Google's font CSS is loaded into a low cascade layer so the page renders exactly as before.
- Fixed lost sticker updates on fast taps: writes are now queued per sticker so the newest state always reaches Supabase last, and the correction button's label is translated and names its sticker.
- The sync indicator now tells the real state (signed out, cloud unavailable, sync failed) instead of always saying "Synced"; a failed PDF export shows a message; sticker cards expose `aria-pressed` and a singular/plural duplicate count to screen readers; Spanish venue names are translated in English.
- Interface text no longer uses middle dots as separators (status lines, PDF titles and PDF rows read as plain sentences). When the album fails to load from the cloud, the sync indicator says so, offers a "Try again" button and is announced to screen readers; sticker taps and PDF exports are blocked with a clear notice until it loads, so an empty view can no longer overwrite saved progress.
- The search box, the sign-in button and the album's group tabs are now 44 px, a comfortable size for fingers.
- When the album fails to load, the red notice with its "Try again" button now shows on the home and stats pages too (they used to hide it), and "The cloud is not responding" offers the same "Try again" as "We couldn't load your album": both reconnect to the cloud and then reload the album, like the app does on startup.
- Screen readers now announce the red "We couldn't load your album" notice as soon as it appears, and the sync indicator below stays quiet in that state so the failure is not read twice. With the cloud down, the sign-in form now points to the "Try again" button in the notice above instead of asking to reload the page.
- Pressing "Try again" now shows "Syncing…" in the red notice while the album reloads; if it fails again, the notice comes back and screen readers announce it again (it used to stay silent). The sign-in form's "cloud unavailable" message now uses the `auth.error.cloud_unavailable` key like the other sign-in errors, with the same text.

## [1.0.0] - 2026-05-26

- Prepared the initial open-source release under the MIT License.
- Shipped the complete 992-sticker Germany edition catalog.
- Added email/password authentication, password recovery, and conditional Google OAuth.
- Protected Supabase synchronization with RLS and integrity constraints.
- Added PDF export and a responsive bilingual experience.
- Hardened CSP and updated audited runtime dependencies.
- Added reproducible documentation, a security policy, community guides, and CI.
