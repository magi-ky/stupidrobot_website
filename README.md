# StupidRobot Translations

The website for **StupidRobot Translations**: English fan translation patches for Japanese-only Nintendo 3DS games.

- **Live site:** https://magi-ky.github.io/stupidrobot_website/
- **Links page (for bios):** https://magi-ky.github.io/stupidrobot_website/#/links

## Pages

| Page | Address | What's on it |
| --- | --- | --- |
| Home | `#/` | Hero, every project with progress bars, how the patches work, latest updates, Discord call to action |
| Projects | `#/projects` | All projects |
| Project | `#/projects/<slug>` | Box art, game facts, status with notes, about the game and patch, that project's updates, download button |
| Updates | `#/updates` | Every progress post, newest first |
| How to install | `#/install` | Luma3DS install steps, title ID table, questions |
| About | `#/about` | What the team does, the roles, the emote wall |
| Links | `#/links` | Bio-link hub |

## Built with

- [React](https://react.dev) + [Vite](https://vite.dev)
- [React Router](https://reactrouter.com) (`HashRouter`, so refreshing any page works on GitHub Pages)
- [react-icons](https://react-icons.github.io/react-icons/)
- Fonts: Lilita One (headings) and Poppins (body) from Google Fonts, matching the brand kit
- Hosted on GitHub Pages via [`gh-pages`](https://www.npmjs.com/package/gh-pages)

## Running it locally

You need [Node.js](https://nodejs.org) installed.

```bash
npm install     # first time only
npm run dev     # start a local copy with live reload
```

Then open the address it prints (usually http://localhost:5173/stupidrobot_website/).

```bash
npm run lint      # check the code for mistakes
npm run build     # build the site into dist/
npm run preview   # preview the built site locally
```

## Updating the content

Everything you'd want to change lives in **[`src/data/site.js`](src/data/site.js)**. In any text there, `**double stars**` make bold and `*single stars*` make italics, same as Discord, so posts can be pasted in nearly as-is.

| To change… | Edit this in `site.js` |
| --- | --- |
| Discord invite (every Discord button) | `discordInvite` |
| Social links (header, footer, links page) | `socials` (empty `url` = hidden) |
| Games, their status and progress bars | `projects` |
| Progress posts | `updates` |
| Roles on the About page | `roles` |

### Updating a project's progress

Find the game in `projects` and change the numbers in `progress`:

```js
{ label: "Translation", pct: 98, note: "All 4,800 base-game lines…" },
{ label: "Testing", text: "In progress", note: "Prologue confirmed on hardware." },
```

`pct` draws a bar (it turns blue with a tick at 100). Leave `pct` out and use `text` for something without a percentage. Change `status` to `"planning"`, `"translating"`, `"testing"` or `"released"` to change the pill on the card.

### Releasing a patch

Set the project's `download` to the download link (a GitHub release, for example) and `status` to `"released"`. The "Patch not out yet" button becomes **Download patch**.

### Posting an update

Add an entry to `updates` (order doesn't matter, they're sorted by date):

```js
{
  date: "2026-12-01",
  project: "maplestory",          // a project's slug
  note: "Release!",               // optional yellow tag
  whatsNew: [
    "**Patch released:** grab it from the project page.",
  ],
  next: "Bug fixes from your reports.",
},
```

### Adding a game

1. Put the box art in `src/assets/boxart/` (about 520px wide is plenty).
2. Import it at the top of `site.js`.
3. Copy an existing entry in `projects`, give it a new `slug` (the address: `#/projects/<slug>`) and fill it in.

### Other places to edit

- **Home page text** (hero, "How our patches work"): [`src/pages/Home.jsx`](src/pages/Home.jsx)
- **Install steps and questions:** [`src/pages/Install.jsx`](src/pages/Install.jsx)
- **About text:** [`src/pages/About.jsx`](src/pages/About.jsx)
- **Colours and fonts:** the variables at the top of [`src/index.css`](src/index.css)

## Deploying

The first time:

1. Create a GitHub repository called `stupidrobot_website` (if you pick another name, change `base` in [`vite.config.js`](vite.config.js) and the addresses in [`index.html`](index.html) to match).
2. Push this folder to it.
3. Run `npm run deploy` once, then in the repository's **Settings → Pages**, set the source to the `gh-pages` branch, `/ (root)`.

After that, every time you change something, commit, push, and run:

```bash
npm run deploy
```

This builds the site and publishes it to the `gh-pages` branch. The live site updates about a minute later.

## Project structure

```
src/
  data/site.js     ← site content (projects, updates, links, roles)
  components/      ← Header, Footer, PageHeader, ProjectCard, ProgressBar,
                     UpdateCard, StatusPill, DiscordButton, Rich (bold/italic text)
  pages/           ← Home, Projects, Project, Updates, Install, About, Links, NotFound
  assets/          ← logos, box art, emotes, role icons, stickers (from the brand kit)
  index.css        ← brand colours, fonts and all styles
public/            ← favicon, phone icon and the social share image
```

## To do

- [ ] Add the Discord invite to `discordInvite`
- [ ] Add a GitHub (or other) link to `socials`, or remove it
- [ ] Fill in `download` for each game as patches release
- [ ] Custom domain (optional)

## Credits

Brand, art and translations by StupidRobot Translations. StupidRobot is an unofficial fan project, not affiliated with Nintendo or any game's publisher.
