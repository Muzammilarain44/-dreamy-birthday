# 🎂 Dreamy Pastel — 10-Layer Cinematic Birthday Experience

A premium, reusable, interactive birthday website built with **React + Vite**.
It is a 10-scene cinematic journey — secret invitation, mystery gift, flower
rain, grand reveal, birthday cake, memory gallery, heartfelt letter, magical
bloom, grand celebration and a final surprise — with animations, confetti,
fireworks, background music and sound effects.

**No real name and no personal photos are included.** Every scene is a
full-screen cinematic artwork page (slow Ken Burns drift + pastel scrim)
with the interactive elements living on top of the art. It ships with
generic messages, ready to customize for anyone by editing **one config file**.

![Mobile — Scene 01](docs/screenshots/mobile-01-invitation.jpg)

## ✨ Features

- **Exactly 10 interactive scenes**, each its own React component
  (`src/scenes/Scene01.jsx` … `Scene10.jsx`)
- **3D envelope** opening with wax seal and rising invitation card
- **3D gift box** with ribbon, flying lid, light burst and confetti
- **Flower rain**, floating butterflies, hearts and glowing particles
- **Grand reveal** with GSAP letter-by-letter typography + fireworks
- **Animated cake** — blow the candles, smoke + confetti celebration
- **Polaroid gallery** (5 images) with lightbox, keyboard navigation
  (← → Esc) and graceful placeholders if an image is missing
- **Unfolding letter** with gradual handwritten-style text reveal
- **Magical blooming flower** (GSAP petal stagger)
- **Grand celebration** — canvas confetti + pastel fireworks + balloons,
  with a working **CELEBRATE AGAIN** button
- **Final surprise** with **EXPERIENCE AGAIN** full reset/replay
- **Audio system** — original background music (fade in/out, play/pause,
  mute, volume slider) + 8 sound effects; starts only after first tap and
  can never block navigation if a file is missing
- **Fully responsive** — mobile-first portrait layouts for Android/iPhone,
  cinematic desktop layouts, tablet support, no horizontal scrolling
- **Accessible** — keyboard-focusable buttons, visible focus rings, alt text,
  `prefers-reduced-motion` support, mute control
- **No backend, no paid APIs, no external requests** — fonts, images and
  audio are all local files

## 🛠 Tech stack

React 18 · Vite 6 · Framer Motion · GSAP · Lucide React ·
Canvas API (confetti/fireworks) · HTML Audio API · CSS3

## 🚀 Run it

```bash
npm install
npm run dev      # development server
npm run build    # production build → dist/
npm run preview  # preview the production build
npm test         # config + asset tests
```

## 🎨 Customize it (the only file you need)

Everything personal lives in **`src/config/birthdayConfig.js`**:

### Add a name
```js
name: 'Ayesha',   // leave '' for a universal site with no name
```
The name automatically appears on the invitation, the reveal heading
("Happy Birthday, Ayesha!"), the letter and the final scene. When empty,
no awkward blank text is shown anywhere.

### Change messages & buttons
Edit any text under `messages: { … }` and `buttons: { … }` — opening line,
gift text, cake wish, letter paragraphs, final message, and every button
label are all wired to the UI.

### Replace scene artwork
Each scene's full-screen image is set under `backgrounds: { … }` in the
config (`scene01` … `scene10`), pointing at `public/images/scene-*.webp`.
Replace those files — or point to your own portrait images — to re-skin
every page.

### Replace gallery photos
1. Put your images in **`public/images/`** (JPG/PNG/WebP).
2. Point the config at them:
```js
gallery: [
  { image: '/images/memory-1.webp', caption: 'A Beautiful Memory', alt: '…' },
  // add or remove entries freely — 5 included by default
],
```
Captions are editable; if a file is missing, a pretty placeholder is shown
instead of a broken icon.

### Replace music & sound effects
- Background music: replace **`public/music/birthday.mp3`** (or change
  `audio.background` in the config). It loops automatically.
- Sound effects: replace files in **`public/sounds/`**
  (`envelope`, `gift`, `sparkle`, `bloom`, `reveal`, `blow`, `confetti`,
  `fireworks`) or edit `audio.sounds` paths.
- Set `audio.enabled: false` to disable all audio, or adjust `audio.volume`.

The included music and effects are **original tracks generated for this
project** — no copyrighted audio.

### Change the theme colours
Edit the hex values under `colors: { … }` in the config
(baby pink, lavender, cream, peach, rose, light purple, plum, white).
The whole site re-skins itself via CSS variables.

## 📁 Project structure

```
DreamyPastel/
├── public/
│   ├── images/          # 10 scene artworks + gallery images
│   ├── music/           # background music
│   ├── sounds/          # 8 sound effects
│   └── fonts/           # self-hosted fonts (OFL)
├── src/
│   ├── components/      # Envelope, GiftBox, BirthdayCake, PhotoGallery,
│   │                    # BirthdayLetter, MagicFlower, Fireworks (canvas),
│   │                    # AudioManager, ProgressIndicator, SceneTransition…
│   ├── scenes/          # Scene01.jsx … Scene10.jsx
│   ├── config/
│   │   └── birthdayConfig.js   # ← customize everything here
│   ├── styles/          # fonts.css, global.css, animations.css, responsive.css
│   ├── App.jsx          # scene manager (navigation lock, replay reset)
│   └── main.jsx
├── tests/               # config & asset tests (node --test)
├── docs/screenshots/    # desktop + mobile screenshots of every scene
├── index.html
├── package.json
├── vercel.json
└── README.md
```

## ☁️ Deploy on Vercel (free)

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import
   the repository.
3. Framework preset: **Vite** · Build command: `npm run build` ·
   Output directory: `dist` (a `vercel.json` with these settings is included).
4. Click **Deploy** — no environment variables needed.

## 🐙 Upload to GitHub

```bash
git init
git add .
git commit -m "Dreamy Pastel birthday experience"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

`node_modules/` and `dist/` are git-ignored; Vercel builds from source.

## ✅ Tested

- All 10 scenes walked end-to-end in a real browser at **1440×900** and
  **390×844** (56 checks): every button, auto-advances, lightbox keyboard
  navigation, mute/volume, replay reset — **zero console errors**, zero
  horizontal overflow on mobile.
- Background music + all 8 sound effects verified loading.
- Config change verified: adding a name updates invitation/reveal/letter/final;
  a missing gallery image falls back to a placeholder.
- `npm test` — 6/6 config & asset tests pass.
- `npm run build` — production build succeeds
  (JS ≈ 124 KB gzip, CSS ≈ 7 KB gzip).

## 📝 Notes & limitations

- Music starts after the first tap/click (browser autoplay rules) — this is
  intentional and handled gracefully.
- The gallery ships with AI-generated decorative artwork, not real photos.
- Particle counts automatically scale down on small screens and with
  reduced-motion enabled, to stay smooth on phones.
