# UI and behavior verification

The refreshed application was installed using the existing lockfile and tested with a local production Vite preview in headless Chromium on Linux, not on the target Windows computer.

| Viewport | Navigation | Layout and interaction |
| --- | --- | --- |
| 390 × 844 | Mobile menu | Passed |
| 768 × 1024 | Mobile menu | Passed |
| 1279 × 900 | Mobile menu | Passed |
| 1280 × 900 | Full desktop nav | Passed |
| 1440 × 900 | Full desktop nav | Passed |

Checks included: no horizontal page overflow, one main heading, unique internal navigation targets, one Gatherings section and one Watch section, opening/closing dropdowns and mobile drawer, Escape and focus restoration, welcome dialog, events rail previous/next, two configured Zoom links, Wednesday contact fallback, and scrolling back to the top. No browser uncaught exceptions were recorded in the viewport runs.

Keyboard checks (390 and 1440): Enter activates the navigation, Tab reaches links, Escape closes the menu and restores focus, Enter opens the welcome dialog, Escape closes it, and the marquee pause control works. Reduced-motion simulation confirmed the static announcements, stopped lighthouse animation, visible reveal content and instant scrolling. All local images decoded successfully, including the pastor portrait.

Production build: passed.

## Preview screenshots

Open the PNGs in `docs/previews/` to compare the new layout at 390, 768 and 1440 pixels, inspect mobile and desktop menus, and review the events rail. The full desktop screenshot was captured with reduced motion enabled and all lazy-loaded photographs decoded.

## Before publishing

Confirm the real meeting details with the congregation, especially Wednesday access. Existing external links were checked for presence and correct internal navigation; actual Zoom calls, Facebook streams, telephone connections and email delivery were not performed. Test the production deployment on your own Windows machine and on a physical mobile device.
