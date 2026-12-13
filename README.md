# Prabha.org — your website

A simple, bilingual (English + Sinhala) site made of plain HTML, CSS and a little JavaScript.
No installs needed. **Double-click `index.html` to preview it** in your browser.

## What's in this folder

```
index.html            Chooses English or Sinhala, then redirects
en/                   English pages (index, about, consultation, teachings, news, contact)
si/                   Sinhala pages  (same file names)
assets/
  style.css           All colours and layout. Colours are at the top (:root).
  events.js           >>> YOUR NEWS & EVENTS. The file you will edit most. <<<
  social.js           >>> YOUR SOCIAL MEDIA LINKS (Facebook, Instagram, TikTok, WhatsApp, YouTube) <<<
  main.js             Menu + draws the News & Events lists (no need to edit)
  logo.png            Your gold emblem (transparent background) used in header and footer
  favicon.png         Small version for the browser tab
  apple-touch-icon.png  Icon when someone saves the site to a phone home screen
  hero.jpg            The background photo at the top of the home page
```

Every page exists twice, once in `en/` and once in `si/`, with the same file name.
The "සිංහල / English" button in the header jumps to the twin page.

## Add a news item or event

1. Open `assets/events.js` in Notepad or VS Code (free: code.visualstudio.com).
2. Copy one `{ ... },` block, paste it at the top of the list, change the text.
3. Save. Events move from "Upcoming" to "Past" automatically after their date.

The four starter items are **samples** (marked "[Sample]") — replace or delete them.

## Add your social media links

Open `assets/social.js` and paste each address between the quotes (examples are
inside the file). Until a link is added, its button on the Contact page is greyed
out and marked "soon". WhatsApp uses `https://wa.me/94` followed by your number
without the leading 0 (e.g. `https://wa.me/94771234567`).

## Change the words

Open the page in Notepad / VS Code and edit the text between the tags, e.g.
`<h1>About Prabha</h1>`. Do the same in the Sinhala twin. Anything in
**[square brackets]** is a placeholder for you to fill in.

## Change the colours

Open `assets/style.css`. The first block (`:root { ... }`) holds the palette,
taken from your logo and stage artwork: `--maroon` / `--maroon-deep` (headings,
header, footer), `--gold` (buttons and highlights), `--ember` (warm orange accent)
and `--bg` (cream page background).

## Change the logo or the home page photo

Replace `assets/logo.png` (keep a transparent background, gold works best on the
dark header) or `assets/hero.jpg` (a wide 16:9 image about 1600 px wide; keep the
left side dark because the headline sits there). Keep the same file names.

## Make the consultation form work

The form is wired to **Formspree** (free plan available):
1. Sign up at formspree.io and create a form.
2. Copy its ID (looks like `xyzabcde`).
3. In `en/consultation.html` and `si/consultation.html`, replace `YOUR_FORM_ID`
   with that ID. Requests then arrive in your email.

## Things to check before going live

- [ ] Replace every [placeholder] (team, phone, address, "within [X] days").
- [ ] Have a native Sinhala speaker review all Sinhala text, especially Dhamma terms.
- [ ] Confirm the helpline numbers on the consultation pages (1926, 1990, 119) are current.
- [ ] Replace `hello@prabha.org` once your email address exists.
- [ ] Replace the sample events in `assets/events.js`.

## Publish (free)

Cloudflare Pages, Netlify or GitHub Pages can host this folder for free.
Upload the whole folder (keep the structure), then add `prabha.org` as a custom
domain in the host's settings and copy the DNS records it shows you into the
place where you bought the domain.
