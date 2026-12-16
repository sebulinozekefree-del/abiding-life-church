# Abiding Life Grace & Faith Church

A frontend-only React and TypeScript site built with Vite. Run `npm ci` and `npm run dev` to start the local preview. `npm run build` checks types and produces the static site in `dist/`.

## Content

- Edit the slides, contact links, and featured YouTube messages in `src/content.ts`. The video library embeds a curated set of messages with the YouTube privacy-enhanced player. Keep the pastor and study links in `src/Sections.tsx` in sync when changing the list.
- Weekly times are in Eastern Time. Update the schedule in the gathering links in `src/main.tsx`, slide text in `src/content.ts`, and the joining details in `src/Sections.tsx` together.
- [Church homepage](https://abidinglife.net/church) and [leadership page](https://abidinglife.net/leadership) provide the schedule, contact information, and pastor profiles and portraits. The three wide WebP images are AI-generated illustrations of worship, fellowship, and Bible study. They do not depict the actual congregation.
- [Sunday service instructions](https://www.youtube.com/watch?v=ZTYdr7Wkicg) direct Zoom requests to [Project Grace Movement](https://www.facebook.com/projectgracemovement/).
- Prayer requests use the visitor’s email app. Donations and newsletter registrations stay on the church’s existing website. This site has no backend or visitor database.

## GitHub Pages

[Open the website](https://sebulinozekefree-del.github.io/abiding-life-church/)

The source lives on `main`. To release an update after pushing the source, run `npm run deploy` from a clean checkout with push access to `origin`. This builds the frontend and publishes `dist/` to the root of the `gh-pages` branch. A push to `main` alone does not publish a release.
