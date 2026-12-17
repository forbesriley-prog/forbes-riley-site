# Naked Mastermind page: handoff (Dec 14, 2026)

Live: https://site.forbesrileyhq.com/nakedmastermind (short address; the page is `/nakedmastermind.html`)
Replaces: https://levelupwithforbes.com/nakedmastermind (the page builder asked for changes on Dec 14)
Event: Wednesday, January 13, 2027, 7–8pm EST, live on Zoom.
Source: `src/standalone/nakedmastermind.html` (one self-contained file: CSS, HTML, JS); images in `src/img/nakedmastermind/`. Build with `python3 build.py`, copy `dist` to `docs`, commit, push to `main`. GitHub Pages serves `docs`. Takes 1-3 minutes to go live.
Brand rules: `marketing/FORBES-RILEY-BRAND-BRIEF.md` and https://site.forbesrileyhq.com/brand.html

## The brief from Katrina
Improve the current page; don't reinvent it. Same layout, same words. The vibe is the neon stage (dark purple, pink and blue spotlights, glossy floor) with the new Naked Mastermind logo.

## What is on the page, top to bottom
1. Hero on the neon stage: the new logo with Forbes beside it (waist-up cutout fading into the floor), "Wednesday, Jan 13 at 7pm EST" + pink script "Join us!". On the right: "New Year, New You!", "Time to strip away those old habits and uncover the real you!", the sign-up form (Full Name, Email Address, Phone Number, Terms checkbox) and "CLICK HERE TO SECURE YOUR TICKET".
2. The Zoom gallery photo on a monitor beside the four perks (pink sparkles, same wording as the old page).
3. "What our guests are saying": the 11 real guest comments from the old page's screenshots, word for word, as cards (name, Facebook or Zoom chat).
4. FAQ with the "Your camera stops here" graphic beside it: Is it really naked? / When is Naked Mastermind? / Have more questions? (old page's wording).
5. Final: logo on the stage floor + "Click Here To Secure Your Seat To Naked Mastermind! You are not going to want to miss out on the fun..." (scrolls up to the form).
6. Footer: "Owned and operated by Forbes Riley Media, MJR Dominion llc. Copyright © 2026".

## Sign-ups
The form fields are on the page (Katrina, Dec 14: "just have the fields they will fix on their end"), but they're not connected to the CRM. The page builder connects them in GHL. On site.forbesrileyhq.com, submitting just opens https://levelupwithforbes.com/nakedmastermind (no details passed along), so nobody's sign-up silently disappears. The final button scrolls up to the form (`#seat`).

## GoHighLevel paste kit (for the page builder)
Made with `python3 tools/make-ghl.py nakedmastermind "Naked Mastermind page"` (the tool now takes any page name; with no arguments it still builds Inner Circle from `dist/`).
- `docs/ghl/nakedmastermind-full.html`: everything in one paste. Put it in ONE Custom JS/HTML element on a blank funnel step.
- `docs/ghl/nakedmastermind-paste.html`: markup only; loads `nakedmastermind.css` and `nakedmastermind.js` from site.forbesrileyhq.com.
- Images load from `https://site.forbesrileyhq.com/img/nakedmastermind/`, so don't move or rename them.
- **In GHL:** connect the hero form (`<form id="f">`, fields `full_name`, `email`, `phone`, terms checkbox) to the Naked Mastermind sign-up, or swap it for the native GHL form element in the same spot. Also remove the one line in the script that sends a submit to levelupwithforbes.com/nakedmastermind.
- Also fix the funnel step's browser tab title: it says "Naked Truth Masteremind".

## Still needs a human decision
- Name: the logo says "Naked Mastermind"; the old page says "Naked Truth Mastermind". The new page uses "Naked Mastermind" everywhere.
- **Forbes approval:** the "Your camera stops here" photo looks AI-made. Photos of Forbes need her OK (Creative Request Kit). It is live now: if she says no, remove the `<img src="img/nakedmastermind/camera-stops.webp" ...>` line in the FAQ.

## Katrina rejected (do not bring back)
- Using the stage photos raw as full-screen backgrounds with the baked-in sign ("this is terrible i just gave you the photo for vibes").
- A neon sign drawn in CSS/SVG, CSS spotlight beams, Forbes in a neon arch ("its looks shit").
- A from-scratch layout with the form moved below the hero ("yikes").

## Assets
- `logo.png`: Katrina's new logo with its white background removed (macOS Vision subject cut, then every white letter face kept whole so MASTERMIND has no see-through patches). Original (white background) is from Katrina, Dec 14.
- `forbes.png`: Forbes cut out of the old page's approved poster (`naked-mastermind-1-1.png`), cropped at the waist above the old gold lettering, faint haze cleared.
- `stage.jpg`: Katrina's vibe stage photo, trimmed on the left so its printed sign doesn't show.
- `zoom-gallery.png`: the monitor image from the old page with the big waving Zoom gallery from Katrina (Dec 14) on its screen.
- `camera-stops.webp`: "Your camera stops here" graphic from Katrina, Dec 14 (needs Forbes's OK, see above).
- Mock with a working-looking form (for showing): https://claude.ai/artifact/XxadQR9zfk1UXcDUs59JHw; working copy in forbes-hq `naked-mastermind/`.

## Known gotchas
- The guest-comment cards use class `.q`, the same name Inner Circle uses for its quote marquee. That's fine while each page has its own CSS, but don't paste both kits on one funnel step.
- Don't put a `drop-shadow` filter on the masked Forbes cutout: it draws a faint box around her.
