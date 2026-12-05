# Website design and interaction system

**1 December 2026 · Editorial website edition**

The [ARMS design-system handoff](../../design-system/ARMS_Design_System.md) records the current website design. The [offline guide](../../design-system/ARMS_Design_System.html) includes the hero, industry cards, audience pair, service selector, workforce plan and FAQ. The earlier [November application record](28-DESIGN-SYSTEM-APPLICATION.md) documents the initial burgundy rollout.

## Implementation

- Load the shared foundation tokens through `app/globals.css`. Run `npm run design:sync` after editing the source tokens in the sibling design-system folder. The application ships its own copy of the tokens, fonts and logos.
- [Home styles](../app/home.module.css) define the split hero, equal-width audience actions, sector navigation, card grids and responsive behaviour. Montserrat SemiBold headings use Georgia italic emphasis in English. Use upright Devanagari and zero tracking in Hindi.
- [Shared styles](../app/globals.css) apply the fine-sand texture, primary and reverse marks, 4 px controls, header and footer. Forced-colours mode removes the texture.
- [Editorial styles](../app/editorial.css) define the layered photo frame, text-led and split page heroes, square paper forms, cards, job filters and staff panels. [Service styles](../components/workforce-services.module.css) define the native radio selector and offset checklist.
- Use the five [supplied concept images](29-SUPPLIED-WORKPLACE-PHOTOS.md), visible disclosures and descriptive alt text in both languages. The home frame is 1.52:1 on desktop and 1.7:1 at 900 px and below. Give all four sectors equal space.
- Keep keyboard focus visible, provide native labels and headings, and preserve the reduced-motion and forced-colours treatments. Check both languages from 320 px through desktop.
