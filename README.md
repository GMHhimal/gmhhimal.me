# Haritha Himal — Portfolio / Showreel (Updated November 2026)

This version uses the newly supplied transparent portrait PNG and all eight submitted featured films. It includes the neon green intro, a responsive short-form and long-form gallery, project case studies, skills, services, About, work history, education, certifications and contact details.

## What's updated

- `PORTFOLIO` title is a single responsive SVG wordmark with a soft glow, rather than individually background-clipped animated letter spans. Its full vector viewBox and generous margins prevent clipped glyph corners and the former rectangular filter artifact.
- `Every tool, in one orbit.` / Tech Universe section removed completely from the page.
- Previously removed `The Lab` section stays absent.
- The latest uploaded PNG is used directly from `src/assets/images/portrait-cutout.png`.
- 4 short-form clips and 4 long-form clips now have web-optimised, fast-start H.264 MP4s and generated WebP posters. These were created from your uploaded RAR videos; no reference video was inserted.
- Updated the Astronaut Game GitHub link to `https://github.com/GMHhimal/Astronault-Project-MPM` and the VR Nursing Game GitHub link to `https://github.com/Seniduni/Research-Project-J26-IM-304`.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (normally `http://localhost:5173/`). Build for production with `npm run build` and deploy the generated `dist/` folder. For Vercel, connect this directory as a Vite site; Build Command `npm run build`, Output Directory `dist`.

## Video gallery and thumbnails

All MP4 and WebP files live in `public/showreel/`. Gallery order, captions, video paths and poster paths are defined in `src/data/showreel.ts`. The clip cards play a muted preview on mouse hover, and click/tap opens the full video with sound controls. On touch screens, use a tap to play.

**Short-form:** Burger Motion Ad (square content displayed without cropping), Fashion Edit, Kids Footwear Reel, Social Story Edit.

**Long-form:** Animated Explainer, Hologram Stage VFX, Kids Footwear Commercial, City VFX Sequence.

You can change the titles or rearrange the objects in `src/data/showreel.ts`. Keep MP4 video sources as `/showreel/name.mp4` and poster paths as `/showreel/name.webp`.

The videos are compressed for web delivery to keep the complete site ZIP practical, while preserving their original overall content and audio tracks (where present).

## Other editable content

- `src/data/personal.ts`: name, biography, social links, CV, roles, contact details
- `src/data/projects.ts`: project names, GitHub links, case studies, project covers and videos
- `src/data/showreel.ts`: short-form/long-form film galleries
- `src/components/hero/Hero.tsx` and `src/showreel.css`: main heading, hero effects and responsive typography
- `src/assets/images/portrait-cutout.png`: uploaded portrait cutout
- `public/cv/Haritha-Himal-CV.pdf`: CV

Stack: React, TypeScript, Vite, Tailwind, GSAP, Framer Motion, Three.js, React Three Fiber.
