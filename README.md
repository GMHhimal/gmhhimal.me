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

## SEO සහ Google Search Console — සිංහල මාර්ගෝපදේශය

### දැන් සකස් කර ඇති දේ

- Video Editing, Unity Game Development සහ 3D Character Modeling සඳහා වෙන වෙනම HTML service pages තුනක් build වෙනවා. ඒවා කියවීමට JavaScript අවශ්‍ය නැහැ.
- සේවා pages වලට අදාළ විස්තර, වැඩ සාම්පල වෙත links, project brief එකට අවශ්‍ය දේ, FAQs, Fiverr gig එක සහ WhatsApp buttons තිබෙනවා.
- Home page එකෙන් සේවා pages තුනටම links තිබෙනවා. සේවා pages අතරත් links තිබෙනවා.
- Titles, descriptions, canonical URLs, social sharing image සහ Person/Service/Breadcrumb structured data සකස් කර තිබෙනවා. Structured data තිබීමෙන් විශේෂ Google result එකක් ලැබෙන බව සහතික වෙන්නේ නැහැ.
- WhatsApp අංකය: **078 288 1013**. ජාත්‍යන්තර අංකය: **+94 78 288 1013**. Link: <https://wa.me/94782881013>.
- Live domain පරීක්ෂාවේදී `https://gmhhimal.me/` → `https://www.gmhhimal.me/` ලෙස redirect වුණා. ඒ නිසා canonicals සහ sitemap එක `www` host එක භාවිත කරනවා.

මේ වෙනස්කම් local project එකේ සකස් කර තිබෙනවා. Live website එකට බලපාන්න production deployment එක අවශ්‍යයි. Fiverr account එකේ gigs සංස්කරණය කිරීම සහ Google/DNS ownership verification මෙහිදී සිදු කර නැහැ.

### 1. පළමුව website update එක publish කරන්න

Project folder එකෙන්:

```bash
npm run build
```

Vercel project එකේ Build Command එක `npm run build`, Output Directory එක `dist` ලෙස තිබිය යුතුයි. දැනට භාවිත කරන Git deployment ක්‍රමයෙන් මේ code publish කරන්න, නැත්නම් ඔබේ hosting workflow එකෙන් `dist` deploy කරන්න. `dist` එක Git එකට commit කිරීම අවශ්‍ය නැහැ.

`vercel.json` හි `trailingSlash: true` සකස් කර තිබෙන්නේ `/services/video-editing/` වැනි canonical paths එකම ආකාරයෙන් භාවිත කිරීමටයි. [Vercel routing documentation](https://vercel.com/docs/project-configuration/vercel-json#trailingslash).

Deploy වුණාට පස්සේ පහත addresses හතරම browser එකේ වෙන වෙනම open කර බලන්න. Service page එකකට ගිය විට එම සේවාවේ විස්තර පෙන්විය යුතුයි; home page එක පමණක් පෙන්වනවා නම් hosting routing එක පරීක්ෂා කරන්න.

```text
https://www.gmhhimal.me/
https://www.gmhhimal.me/services/video-editing/
https://www.gmhhimal.me/services/unity-game-development/
https://www.gmhhimal.me/services/3d-character-modeling/
```

මේ දෙකත් විවෘත කර බලන්න:

```text
https://www.gmhhimal.me/robots.txt
https://www.gmhhimal.me/sitemap.xml
```

Sitemap එකේ ඉහත pages හතරම තිබිය යුතුයි. `#services`, `#contact` වගේ section links වෙනම pages ලෙස sitemap එකට දාන්න එපා. Fiverr URLs ද මේ website එකේ sitemap එකට දාන්න එපා.

### 2. Google Search Console වෙත domain එක එකතු කරන්න

1. [Google Search Console](https://search.google.com/search-console/) වෙත ඔබේ Google account එකෙන් sign in වෙන්න.
2. Property selector එකෙන් **Add property** තෝරන්න.
3. **Domain** තෝරා `gmhhimal.me` පමණක් ඇතුළත් කරන්න. `https://`, `www` හෝ `/` දාන්න එපා. Domain property එකෙන් protocol සහ subdomain versions එකට පරීක්ෂා කරන්න පුළුවන්.
4. **Continue** කළාම Google දෙන TXT record value එක copy කරන්න. එය ඔබේ account එකට අදාළ value එක නිසා මෙතැන උදාහරණයක් copy කරන්න එපා.
5. Domain එකේ authoritative DNS records පාලනය කරන provider වෙත යන්න. ඒ Cloudflare, domain registrar, Vercel හෝ වෙනත් provider කෙනෙක් වෙන්න පුළුවන්. Nameservers යොමු වෙන provider එකේ DNS වෙනස් කරන්න.
6. නව record එකක් දාන්න:

| Field | ඇතුළත් කළ යුතු දේ |
| --- | --- |
| Type | `TXT` |
| Name / Host | `@` හෝ root domain එක සඳහා provider ඉල්ලන අගය |
| Value / Content | Search Console දුන් සම්පූර්ණ `google-site-verification=...` value එක |
| TTL | Auto / Default |

7. Save කර Search Console වෙත ගොස් **Verify** කරන්න. DNS propagation නිසා වහා verify නොවුණොත් පසුව නැවත උත්සාහ කරන්න; Google උපදෙස් අනුව දින දෙක තුනක් දක්වා ගත විය හැකියි.
8. Verification record එක ඉන්පසුත් තබාගන්න. දැනට තියෙන A, CNAME, MX හෝ අනෙක් TXT records ඉවත් කරන්න එපා.

DNS access නැත්නම් **URL prefix** property ලෙස `https://www.gmhhimal.me/` දාලා Google පෙන්වන HTML file හෝ HTML tag verification ක්‍රමය තෝරන්න. HTML file එක `public/` තුළ හරියටම Google දුන් නමින් තබා deploy කරන්න. HTML meta tag එක නම් root `index.html` හි `<head>` තුළ Google දුන් tag එක තබා deploy කරන්න. එම URL prefix එකෙන් ආවරණය වෙන්නේ ඒ address prefix එකයි. [Google ownership verification උපදෙස්](https://support.google.com/webmasters/answer/9008080).

### 3. Sitemap එක submit කරන්න

1. Verified `gmhhimal.me` property එක තෝරන්න.
2. වම් පැත්තේ **Sitemaps** report එකට යන්න.
3. **Add a new sitemap** තැන `https://www.gmhhimal.me/sitemap.xml` ඇතුළත් කරන්න. UI එකෙන් domain prefix එක දැනටම පෙන්වනවා නම් `sitemap.xml` පමණක් ඇතුළත් කරන්න.
4. **Submit** කරන්න. Status එක **Success** ද බලන්න.
5. `Couldn't fetch` වගේ error එකක් නම් sitemap URL එක XML ලෙස public access තිබෙනවාද, login එකක් නැද්ද, hosting එකෙන් HTML home page එක ආපසු දෙනවාද කියා පරීක්ෂා කරන්න.

Sitemap submit කිරීම Google වෙත URLs හඳුන්වා දීමක්. එය indexing හෝ ranking සහතිකයක් නොවේ. [Google Sitemaps report උපදෙස්](https://support.google.com/webmasters/answer/7451001).

### 4. Pages හතරට indexing ඉල්ලන්න

1. ඉහත home page URL එක Search Console හි ඉහළ **URL Inspection** search bar එකට paste කරන්න.
2. **Test live URL** ක්‍රියාත්මක කරන්න.
3. Page fetch සාර්ථකද, crawling සහ indexing allowed ද බලන්න.
4. Tested page එකේ HTML සහ screenshot බලලා සේවාවට අදාළ අන්තර්ගතය Google වෙත පෙනෙනවාද පරීක්ෂා කරන්න. Home page එක React නිසා rendered HTML පරීක්ෂා කිරීමත් ප්‍රයෝජනවත්.
5. **Request indexing** කරන්න.
6. Service pages තුනටත් එකින් එක මේ ක්‍රමයම කරන්න.

`URL is available to Google` කියන්නේ live test එක සමත් බවයි; එය indexed බවට තහවුරුවක් නොවෙයි. පසුව inspection එකේ indexed status සහ Google-selected canonical බලන්න. එකම URL එකට නැවත නැවත request කිරීමෙන් වේගය වැඩි නොවේ. Crawling සඳහා දින කිහිපයක් සිට සති කිහිපයක් ගත විය හැකියි; නියමිත දිනයක් සහතික කරන්න බැහැ. [URL Inspection](https://support.google.com/webmasters/answer/12482179), [Recrawling උපදෙස්](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

### 5. Indexing ගැටලු හඳුනාගන්න

**Page indexing / Pages** report එක බලන්න. වචන සහ menu ස්ථාන UI අනුව සුළු වශයෙන් වෙනස් විය හැකියි.

| Status | කළ යුතු දේ |
| --- | --- |
| Page with redirect | `gmhhimal.me` සිට `www.gmhhimal.me` වෙත redirect වීම මෙහි අපේක්ෂිතයි. අවසාන `www` URL එක inspect කරන්න. |
| Discovered – currently not indexed | Google URL එක දන්නවා. Internal links සහ sitemap පරීක්ෂා කර, live page එක නිවැරදි නම් crawl කිරීමට කාලයක් දෙන්න. |
| Crawled – currently not indexed | Page එකට විශේෂයෙන් ප්‍රයෝජනවත් විස්තර, සැබෑ සාම්පල සහ අදාළ links තිබෙනවාද බලන්න. තත්ත්වය indexing error එකක් බව පමණක් උපකල්පනය කරන්න එපා. |
| Excluded by noindex | Publish කළ HTML හෝ HTTP header එකේ නොදැනුවත්ව `noindex` තිබෙනවාද බලන්න. |
| Blocked by robots.txt | Index කරන්න අවශ්‍ය page/resources අහම්බෙන් block වී තිබේද බලන්න. |
| Not found / 404 | Service page files `dist/services/.../index.html` ලෙස build වී hosting වෙත ගොස් තිබෙනවාද බලන්න. |
| Duplicate / different canonical | Page එකේ canonical සහ final live URL එක ගැළපෙනවාද බලන්න. එක් එක් service page එකට තමන්ගේම canonical එක තිබිය යුතුයි. |

වැරදි හදා deploy කළ පසු live test එක නැවත කර indexing request කරන්න. Search results පමණක් බලා indexing තීරණය කිරීම වෙනුවට URL Inspection භාවිත කරන්න. [Google Page indexing report](https://support.google.com/webmasters/answer/7440203).

### 6. Performance report එකෙන් ඉදිරි වැඩ තෝරන්න

**Performance → Search results** විවෘත කර දත්ත ලැබුණු පසු **Queries**, **Pages**, **Countries**, **Devices** බලන්න. Clicks කියන්නේ Google result එකෙන් පැමිණි clicks; impressions කියන්නේ result එක පෙන්වූ වාර; CTR කියන්නේ impressions වලින් clicks ලැබුණු ප්‍රතිශතය; average position කියන්නේ සාමාන්‍ය search position එකයි.

දත්ත ප්‍රමාණවත් වුණාම අවසන් දින 28 පෙර දින 28 සමඟ සසඳන්න. සතියකට වරක් බලලා මේ ආකාරයෙන් තීරණ ගන්න:

- Impressions තිබුණත් clicks අඩු page එකක title/description එක search කරන අවශ්‍යතාවට ගැළපෙනවාද බලන්න.
- යම් ප්‍රශ්නයකට impressions ලැබෙනවා නම් ඒකට ප්‍රයෝජනවත් පිළිතුරක් එම සේවා page එකේ එකතු කරන්න.
- Mobile visitors සඳහා pages කියවන්න සහ Fiverr/WhatsApp buttons tap කරන්න පහසුද බලන්න.
- Position එක තනි දවසක screenshot එකකින් තීරණය කරන්න එපා; location, device සහ කාලය අනුව search results වෙනස් වෙනවා.

මේවා ඉලක්ක කරගත හැකි search phrases. ඒවාට search volume තිබෙන බවට මෙහිදී මිනුමක් කරලා නැහැ:

| Service | අදාළ search phrases |
| --- | --- |
| Video editing | `video editor Sri Lanka`, `Instagram Reels video editor`, `YouTube Shorts editing` |
| Game development | `Unity game developer Sri Lanka`, `Unity game prototype developer`, `2D 3D game development` |
| 3D modeling | `3D character modeling Sri Lanka`, `Blender character artist`, `character modeling and rigging` |

එකම keyword එක නැවත නැවත දාන්න එපා. සේවා විස්තර සහ සැබෑ වැඩ සාම්පල ස්වභාවිකව පැහැදිලි කරන්න. [Google Performance report](https://support.google.com/webmasters/answer/7576553).

### 7. Website එකේ වේගය සහ සාම්පල වැඩිදියුණු කරන්න

[PageSpeed Insights](https://pagespeed.web.dev/) වෙත URLs දාලා mobile සහ desktop දෙකම බලන්න. Search Console **Core Web Vitals** දත්ත තිබෙනවා නම් LCP, INP, CLS ගැටලු පරීක්ෂා කරන්න. අලුත් හෝ traffic අඩු site එකකට field data නොතිබීම සාමාන්‍යයි. ඒ අවස්ථාවේ PageSpeed lab test එකෙන් ආරම්භ කරන්න. දැනට portfolio එකේ 3D සහ video assets තිබෙන නිසා homepage performance සඳහා ඒවා විශේෂයෙන් පරීක්ෂා කරන්න. [Core Web Vitals report](https://support.google.com/webmasters/answer/9205520).

සෑම සේවාවකටම ඔබේම වැඩෙන් පැහැදිලි සාම්පල එකතු කරන්න. Video සඳහා edit එකේ අරමුණ සහ කළ වැඩ; game සඳහා gameplay, repository හෝ playable demo; 3D සඳහා renders, wireframe සහ ඔබ කළ modeling/texturing/rigging වැඩ සඳහන් කරන්න. Client නම හෝ private work publish කිරීමට අවසර තිබෙන සාම්පල පමණක් භාවිත කරන්න. නව සාම්පල එකතු කළ විට විස්තරත් යාවත්කාලීන කරන්න.

LinkedIn, GitHub සහ ArtStation වැනි ඔබ භාවිත කරන profiles වල අදාළ website field එකට portfolio link එක එකතු කරන්න. Fake reviews, මිලදී ගත් spam backlinks හෝ keyword පිරවූ අන්තර්ගතය භාවිත කරන්න එපා. [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).

### 8. Fiverr gigs සඳහා යෝජිත SEO copy

මේවා Fiverr account එකේ publish කර නැති **drafts**. ඔබ සපයන සැබෑ සේවාව සහ packages සමඟ ගැළපෙන දේ පමණක් භාවිත කරන්න. Fiverr editor එකේ දැනට පෙන්වන title/tag limits සහ category requirements අනුගමනය කරන්න. Existing gig URLs වෙනස් කිරීමට අවශ්‍ය නැහැ.

**Video editing title:** `I will edit Instagram Reels, YouTube Shorts, TikTok and Facebook videos`

යෝජිත tags: `video editing`, `instagram reels`, `youtube shorts`, `tiktok editing`, `social media video`.

Description draft:

> Need an editor for Instagram Reels, YouTube Shorts, TikTok or Facebook videos? I am Haritha Himal, a video editor based in Sri Lanka. I edit footage into clear, engaging social videos using Premiere Pro, DaVinci Resolve and After Effects. Share your footage, reference style, target platform and deadline. We can discuss pacing, captions, colour correction, sound and motion graphics to match your brief. Please message me on Fiverr before ordering so we can confirm the scope, export formats, delivery time and revisions for your project.

**Game development title:** `I will develop a 2D or 3D Unity game and playable prototype`

යෝජිත tags: `unity developer`, `game development`, `game prototype`, `2d game`, `3d game`.

Description draft:

> Turn your game idea into a focused Unity prototype. I am Haritha Himal, a game developer working with Unity and C#. I can help with core mechanics, player controls, scene setup, interface work and asset integration for a 2D or 3D project. Send your game concept, reference games, target platform, Unity version and available assets. Message me on Fiverr before ordering so we can agree the features, milestones, source-code handover, asset requirements and delivery scope. A clear first prototype helps us test the gameplay before expanding the project.

**3D modeling title:** `I will create 3D character models with sculpting, texturing and rigging`

යෝජිත tags: `3d character`, `character modeling`, `blender modeling`, `3d sculpting`, `character rigging`.

Description draft:

> Bring your character concept into 3D. I am Haritha Himal, a Blender artist offering character modeling, sculpting, texturing and rigging for games and animation. Share your concept art or reference images, preferred style, target engine or renderer, polygon budget and texture requirements. We will confirm whether you need a static model, textured character or rigged asset, along with the file formats and handover requirements. Please message me on Fiverr before ordering so the model complexity, deliverables, timeline and revisions can be agreed for your project.

Description එකේ පළමු වාක්‍යයෙන් clientට කරන වැඩ පැහැදිලි කරන්න. Gallery එකට ඒ gig එකටම අදාළ හොඳම samples දාන්න. Packages තුළ video length, gameplay feature scope හෝ model complexity වගේ සැබෑ සීමා සඳහන් කරන්න. Fiverr තුළ communication සඳහා Fiverr messaging භාවිත කරන්න; WhatsApp CTA එක ඔබේ portfolio visitors සඳහායි. [Fiverr Gig creation guidance](https://help.fiverr.com/hc/en-us/articles/360010451397-Creating-a-Gig).

ඔබට Fiverr domain එක අයිති නැති නිසා එම gig URLs ඔබේ Search Console property එකෙන් verify කර indexing request කරන්න බැහැ. ඔබේ portfolio service pages හරහා gigs වෙත clients යොමු කරන්න පුළුවන්. Fiverr page indexing සහ ranking වෙනම පාලනය වෙනවා.

### 9. පළමු මාසයේ වැඩ සටහන

- **මුලින්:** Website deploy කරන්න; URLs, Fiverr links සහ WhatsApp number පරීක්ෂා කරන්න; domain verify කර sitemap submit කරන්න.
- **ඊළඟට:** Pages හතර inspect කර indexing ඉල්ලන්න; mobile layout සහ loading බලන්න.
- **සතිපතා:** Indexing report සහ Performance queries බලන්න; හමු වන ගැටලු නිවැරදි කරන්න.
- **මාසයක් අවසානයේ:** ප්‍රමාණවත් දත්ත තිබේ නම් pages/queries සසඳා ඔබට ප්‍රයෝජනවත් client inquiries ගෙනෙන සේවාවල content සහ සාම්පල තවත් වැඩිදියුණු කරන්න.

SEO එක වරක් button එකක් click කිරීමෙන් අවසන් වෙන්නේ නැහැ. Search Console එක indexing සහ performance බලන්න උපකාරී වෙනවා; Google පළමු ස්ථානයක් ලබාදෙන සැකසුමක් එහි නැහැ. [Google crawling/indexing FAQ](https://developers.google.com/search/help/crawling-index-faq).

### සේවා content වෙනස් කරන තැන්

- `src/data/contact.ts`: WhatsApp, phone, email සහ canonical domain.
- `src/data/services.ts`: Fiverr URLs, card descriptions සහ service page paths.
- `src/data/service-pages.ts`: service pages තුනේ විස්තර, FAQs සහ work links.
- `scripts/service-pages.ts`: static HTML generation සහ development routes.
- `public/service-pages.css`: සේවා pages වල responsive styles.
- `public/sitemap.xml`: public page URLs. Route එකක් වෙනස් කරනවා නම් මෙයත් යාවත්කාලීන කරන්න.

වෙනස් කළ පසු `npm run build` කර නැවත deploy කරන්න.
