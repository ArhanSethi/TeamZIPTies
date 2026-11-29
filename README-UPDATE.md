# Z.I.P Ties website refresh

This package modernizes the seven main pages of https://www.teamzipties.com, using the source at https://github.com/ArhanSethi/TeamZIPTies.

## Preview

Extract this ZIP, then open `index.html` in a browser. All seven primary pages are included. The gallery photos and the Into the Deep video use existing internet URLs, so they need an internet connection. The other four videos are included.

## Apply to the existing website

Copy these files and the `assets` folder into the root of `ArhanSethi/TeamZIPTies`, replacing matching files. Keep the other files already in that repository. Publish through the existing GitHub Pages setup. The existing custom-domain CNAME is included unchanged.

The supplied account has read-only access to that repository, so these changes have not been pushed or published to teamzipties.com.

## What changed

- Shared white navigation with the original logo, orange accent, blue contact button, working mobile menu, and keyboard-accessible More menu.
- Full-width, unblurred team photograph with the heading below it, so no faces are covered or cropped out.
- Consistent spacing, simpler typography, responsive team, robot, outreach, mentor, and gallery layouts.
- Original descriptive paragraphs, team names and roles, outreach figures, sponsor artwork, and 12 gallery photos retained.
- Optimized copies of the existing photos in `assets`; the HEIC portrait is converted to JPEG, and phone-photo orientations are corrected.
- Robot videos use native playback controls. The broken Into the Deep filename is corrected to the existing `intothedeepvid.mp4`. Empty links to missing robot-detail pages are removed.
- A gallery lightbox supports keyboard dismissal and returns focus to the selected photo.
- Contact form keeps the original fields. Because GitHub Pages cannot execute PHP, the button explicitly opens an email draft addressed to `teamzipties@gmail.com`. Visitors review and send in their own mail app. This website does not claim a message was sent.

## Validation

JavaScript syntax, local links and media references, page headings, unique IDs, navigation controls, image descriptions, original descriptive copy, member names, and gallery count were checked. Live browser preview could not be completed because the local preview server was unreachable from the browser in this environment. Desktop and mobile visual review is still needed before publishing.

No packages, build step, or framework are needed. `modern.css` and `modern.js` contain the shared styling and interactions. Older, unlinked pages in the original repository are outside this refresh.
