# Hadiya & Jaseem Jaleel — Digital Wedding Invitation

A mobile-first, luxury Islamic digital wedding invitation built for fast loading and effortless customization.

## Quick Customization (`config.js`)

Open **`config.js`** in any text editor to update:
- **Couple Names & Islamic Headings**: `couple.brideName`, `couple.groomName`, `couple.bismillahArabic`, `couple.tagline`
- **Date, Time & Countdown**: `event.isoDateTime`, `event.dateFull`, `event.day`, `event.month`, `event.year`, `event.time`
- **Venue & Google Maps Link**: `venue.name`, `venue.addressLine`, `venue.mapUrl`
- **Invitation Message & Quranic Verse**: `message.quranArabic`, `message.quranTranslation`, `message.paragraphs`, `message.duaQuote`
- **Photos & Gallery**: `photos.heroIllustration`, `photos.storyIllustration`, `photos.gallery`
- **Background Music**: Place an MP3 file in `assets/audio/` and set `music.src` (e.g. `"assets/audio/wedding-nasheed.mp3"`). Leave `""` to use the built-in ambient instrumental synthesizer.

## WhatsApp Link Preview Setup

In **`index.html`**, update the Open Graph meta tags once you deploy to your live domain (Netlify, Vercel, GitHub Pages, etc.) so WhatsApp displays the rich thumbnail card:
```html
<meta property="og:url" content="https://your-domain.com/" />
<meta property="og:image" content="https://your-domain.com/assets/images/couple-nikah.jpg" />
<meta name="twitter:image" content="https://your-domain.com/assets/images/couple-nikah.jpg" />
```
*(WhatsApp requires a full `https://` URL for `og:image`.)*

## Local Preview

Open via any local static server, for example:
```powershell
python -m http.server 8080
```
Then visit `http://localhost:8080`.
