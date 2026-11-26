# 🎞️ Seamless

**Make seamless Instagram panorama carousels in your browser.** Lay out photos, text and stickers on one wide canvas, export slides that line up perfectly when you swipe. ✨

🌐 **Live app:** [seamlessgram.vercel.app](https://seamlessgram.vercel.app)

No account. No server. No paywall. Your photos never leave your machine. 🔒

## 🎨 What's inside

- 🖼️ **One wide canvas**, 1–20 slides, in portrait, square, story or landscape
- 💅 **216 Design templates** across 24 occasions (party, vacation, birthday, wedding, Diwali, Halloween…), plus a 💞 Love collection. They're photo-first: your photos take up about half of every carousel, and the design frames them
- 🧩 **Classic layouts** that fit any number of photos
- 🔀 **Drag to swap** photos, reposition inside frames, polaroid / film / stamp frames and fun masks
- 😎 **2,141 stickers** (original packs, Fluent Emoji, Phosphor icons), plus Twemoji and your own uploads
- 🔤 **15 fonts** with outlines, shadows and highlight pills, or bring your own
- 🌅 **Backgrounds**: colours, gradients, textures, CC0 skies, or your own images
- 🎛️ **Photo edits**: exposure, warmth, grain and 9 filters
- 📦 **Export** a ZIP at Instagram's best quality (1080 px, sRGB, under 8 MB per slide)
- 💾 **Autosave**, plus `.seamless` backups you can move between devices
- 🌗 Light and dark themes, and it works offline as an installable app

## 🔮 Upcoming features

- 🧷 **Collages**: a Collage templates section for single-slide posts. Every collage template is one slide and holds 1, 2, 3 or 4 photos, so you can make a quick standalone post without building a whole carousel.

## 🚀 Quick start

```bash
git clone https://github.com/alok722/seamless.git
cd seamless
npm install
npm run dev     # 👉 http://localhost:5198
```

You need Node 20.19+ or 22.12+. To run the production build, use `npm run app` (👉 http://localhost:5199).

## 🛠️ Scripts

| Command | Does |
|---|---|
| `npm run dev` | Dev server on 5198 |
| `npm run app` | Build and preview on 5199 |
| `npm run build` | Type-check and build to `dist/` |
| `npm run lint` | oxlint |
| `npm test` | Unit and browser tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright) |

## 🧱 Built with

React 19 · TypeScript · Vite · Konva · zustand · Dexie (IndexedDB) · Workbox PWA · Vitest · Playwright

## 🤝 Contributing

- 🧪 Write a failing test first, then make it pass. Tests live in `__tests__/` beside the code, and e2e tests in `e2e/`.
- ✂️ Keep diffs small, and write no code comments: put the why in the commit message.
- 🎯 Match the house style by hand (no semicolons, single quotes). There's no Prettier.
- 🏷️ Every bundled asset must be free-licensed and credited in [CREDITS.md](CREDITS.md).
- 🤖 Using Claude Code? Read [CLAUDE.md](CLAUDE.md). There are project skills for [new design templates](.claude/skills/design-template/SKILL.md), [assets](.claude/skills/seamless-assets/SKILL.md) and [verifying changes](.claude/skills/seamless-verify/SKILL.md).

## 🔐 Privacy

Everything stays in your browser's IndexedDB. There's no backend, no analytics and no tracking, and at runtime the app only talks to its own origin.

## 🙏 Credits and disclaimer

Fonts, emoji, icons and backgrounds are free-licensed. See [CREDITS.md](CREDITS.md). The original sticker packs were drawn for this project.

Seamless is an independent project. It isn't affiliated with or endorsed by SCRL or Instagram, and it uses none of their assets or services.

## 📄 License

[MIT](LICENSE) 💛
