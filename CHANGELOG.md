# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

- Translated repository documentation and contribution templates into English.
- Refreshed hosted-instance security audit notes and test-count documentation.
- Migrated the CSS build to Tailwind CSS 4: the theme now lives in `tailwind.input.css`, and Google's font CSS is loaded into a low cascade layer so the page renders exactly as before.
- Fixed lost sticker updates on fast taps: writes are now queued per sticker so the newest state always reaches Supabase last, and the correction button's label is translated and names its sticker.

## [1.0.0] - 2026-05-26

- Prepared the initial open-source release under the MIT License.
- Shipped the complete 992-sticker Germany edition catalog.
- Added email/password authentication, password recovery, and conditional Google OAuth.
- Protected Supabase synchronization with RLS and integrity constraints.
- Added PDF export and a responsive bilingual experience.
- Hardened CSP and updated audited runtime dependencies.
- Added reproducible documentation, a security policy, community guides, and CI.
