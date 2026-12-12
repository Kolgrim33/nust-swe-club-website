# NUST SWE Club website

Cinematic, black-and-white website for the NUST Software Engineering Club.
Plain HTML, CSS and JavaScript. No build step. Hosted on Firebase Hosting, with the join form stored in Firestore.

**Live:** https://nust-swe-club.web.app

## Pages

| Page | File | Notes |
|---|---|---|
| Home | `site/index.html` | Hero, live-number counters, contribution graph |
| Projects | `site/projects.html` | Copy a `.card` per project |
| Events | `site/events.html` | Copy an `.event` row; archive grid below |
| About | `site/about.html` | Mission, vision, five pillars |
| Team | `site/team.html` | Empty position cards until roles are confirmed |
| Join | `site/join.html` | Form writes to Firestore `members` |

Shared code: `site/assets/style.css` (design) and `site/assets/app.js` (nav, footer, effects, form).

## Configure

Edit `CONFIG` at the top of `site/assets/app.js`:

- `stats`: members, projects, events shown on the home page
- `whatsapp`, `discord`, `github`: shown as the Join page's next step and in the footer
- `firebase`: the web app config. These values are public identifiers, not secrets. Access is enforced by `firestore.rules`.

## Run locally

```sh
npx firebase-tools emulators:start --only hosting,firestore
```

or just serve `site/` with any static server (clean URLs like `/projects` need Firebase's hosting emulator).

## Deploy your own copy

```sh
npm i -g firebase-tools && firebase login
firebase projects:create your-project-id
# create a Web app and Firestore database in the console, put the web config in app.js
firebase deploy --project your-project-id
```

Always pass `--project` explicitly so you never deploy to the wrong project.

## Join form data

Submissions are written to the Firestore collection `members`:
`name`, `faculty`, `year`, `skill`, `interests[]`, `createdAt`.
Rules allow create-only from the web (validated fields); nobody can read, edit or delete from the browser. View entries in the Firebase console.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Beginners welcome.

## License

Code is [MIT](LICENSE). The club name and logos are not covered by the license.
