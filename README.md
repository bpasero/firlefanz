<p align="center">
  <img src="public/icons/icon-512.png" alt="Firlefanz" width="200" />
</p>

<h1 align="center">Firlefanz</h1>

<p align="center">
  An interactive storybook app for kids — illustrated, narrated, and ready for bedtime.
</p>

<p align="center">
  <a href="https://firlefanz.li">Live App</a>
</p>

---

**Firlefanz** is a dragon/dinosaur-like character (no specific gender) who lives in a small house in a small village, next to **Papalapapp**. Together they embark on epic journeys — over 7 seas, 7 deserts, 7 mountains, 7 rivers, and 7 forests — to discover fantastical places, make new friends, and return home just in time for bed.

The app presents pre-generated illustrated stories in a kids' book format, complete with audio narration, background music, page-turn animations, and a cozy nightlight nook library. Every story is designed to calm young listeners (ages 3–6) and guide them gently to sleep.

<p align="center">
  <img src="public/stories/der-zauber-zoo/cover.png" alt="Firlefanz und Papalapapp im Zauber-Zoo" width="600" />
</p>

## Features

- **Nightlight library ("Das Nachtlicht")** — framed 3:2 cover paintings on warm wooden shelves, lit by a soft nightlight glow
- **Open book reader** — desktop shows a two-page spread (illustration left, text right); mobile stacks them vertically
- **Audio narration** — pre-generated TTS with automatic page turning
- **Background music** — a quiet looping instrumental bed per story, ducking under the narration so the voice always leads
- **Night mode** — warm dark palette for bedtime reading, defaults to OS preference
- **Bilingual** — German (base) and English, with easy extensibility to more languages
- **Downloadable PDFs** — each story available as a printable book
- **PWA** — installable on iOS, Android, and desktop; works offline after first visit

## Story Pipeline

Every story goes through a multi-stage pipeline from idea to finished interactive book:

```mermaid
flowchart TD
    write["<b>1. Write story</b><br/>German text in story.json<br/>(title, teaser, pages)"]
    translate["<b>2. Translate</b><br/>GPT-4o-mini → English<br/>(or any target language)"]
    images["<b>3. Generate images</b><br/>OpenAI gpt-image-2, 1536×1024<br/>→ cover.png + page-N.png"]
    watermark["<b>4. Watermark</b><br/>EXIF + LSB steganography (Sharp)"]
    compress["<b>5. Compress for mobile</b><br/>Sharp → WebP, max 800px, quality 82<br/>→ page-N-mobile.webp"]
    pdf["<b>6. Generate PDF</b><br/>PDFKit, text + images<br/>→ book.pdf"]
    audio["<b>7. Generate audio</b><br/>Gemini 3.1 Flash TTS, voice Algieba<br/>one call per page, PCM → ffmpeg → MP3<br/>→ audio-lang-page-N.mp3"]
    music["<b>8. Generate music</b><br/>Google Lyria 3 Clip, ~30s loop<br/>→ music.mp3"]
    publish["<b>9. Publish</b><br/>Add story ID to App.tsx<br/>Push to main → GitHub Pages"]

    write --> translate
    write --> images
    write --> music
    images --> watermark
    watermark --> compress
    watermark --> pdf
    translate --> audio
    compress --> publish
    pdf --> publish
    audio --> publish
    music --> publish
```

Arrows show what each step depends on; the numbers are the usual order to run them in.

| Step | Tool | What it does |
|------|------|-------------|
| **Write** | Manual | Author story text in German as `story.json` |
| **Translate** | GPT-4o-mini | Machine-translate to English (or other languages) |
| **Images** | OpenAI `gpt-image-2` | Generate cover + per-page illustrations at 1536x1024 |
| **Watermark** | Sharp | Embed EXIF metadata + LSB steganography for copyright |
| **Compress** | Sharp | Create mobile WebP variants (800px, quality 82) |
| **PDF** | PDFKit | Assemble a downloadable/printable story book |
| **TTS** | Google Gemini 3.1 Flash TTS (via OpenRouter) | Narrate each page in its own call, voice `Algieba` |
| **Transcode** | ffmpeg | Convert Gemini PCM output into per-page `audio-<lang>-page-N.mp3` |
| **Music** | Google Lyria 3 Clip (via OpenRouter) | Generate a ~30s looping instrumental `music.mp3` per story |
| **Deploy** | GitHub Actions | Build with Vite and deploy to GitHub Pages |

## Tech Stack

| | |
|---|---|
| **Frontend** | React 19, TypeScript, Vite 7 |
| **Styling** | Tailwind CSS v4 |
| **Fonts** | Fredoka, Playfair Display, Lora (self-hosted via @fontsource) |
| **PDF** | PDFKit |
| **Image processing** | Sharp (watermarking, compression, icon generation) |
| **AI** | OpenAI `gpt-image-2` (images) + GPT-4o-mini (translation); Google Gemini 3.1 Flash TTS / `Algieba` (narration) + Google Lyria 3 Clip (background music), via OpenRouter |
| **Testing** | Vitest + happy-dom (unit), Playwright (e2e) |
| **Hosting** | GitHub Pages with GitHub Actions CI/CD |
| **Analytics** | Umami (privacy-friendly) |

## Development

```bash
npm install          # install dependencies
npm run dev          # start dev server
npm run build        # type-check and build for production
npm run lint         # lint with ESLint
npm test             # run unit tests
npm run test:e2e     # run Playwright e2e tests
```

## License

All Rights Reserved. See [LICENSE](LICENSE) for details.

---

*© 2026 Benjamin Pasero*
