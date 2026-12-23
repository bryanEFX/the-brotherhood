# The Brotherhood — website

React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide.

## Run it
Needs Node 22.12 or newer.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # type-check and production build into dist/

## Deploy to Vercel
**With GitHub**
1. Create a new repository and push this folder to it.
2. On vercel.com choose Add New → Project and import the repository.
3. Vercel detects Vite. Build command `npm run build`, output `dist`. Deploy.

**Without GitHub**

    npm i -g vercel
    vercel          # preview
    vercel --prod   # live

No environment variables are needed.

## Before you share the link
| What | Where |
|---|---|
| Contact email, WhatsApp, Instagram | `src/config/site.ts` |
| Team photos (put files in `public/team/`) | `src/config/site.ts` |
| Replace stock photos with your own (with written consent) | `src/config/images.ts` |
| Full web address for the social preview image | `index.html`, `og:image` |

## Updating the pitch deck
1. Export the new deck to PDF → `public/documents/the-brotherhood-pitch.pdf`.
2. Export each slide as an image → `public/slides/slide-1.webp` … `slide-8.webp`
   (`pdftoppm -r 120 -png deck.pdf slide`, then convert to WebP).
3. If slide count or titles change, edit `slideTitles` in `src/content/copy.ts`.

Do not publish the original `.pptx`: its speaker notes contain private rehearsal notes.

## Structure
    src/config/      contact, team, photos
    src/content/     wording from the pitch deck
    src/components/  shared pieces
    src/sections/    one file per page section
    src/styles/      design tokens (colours, fonts)
