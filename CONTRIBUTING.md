# Contributing

New to open source? Good. This repo is built to be a first contribution.

1. Fork the repo and create a branch: `git checkout -b fix/short-description`
2. Make your change. The site has no build step: edit files in `site/` and open them via the Firebase emulator (see README).
3. Check it on a phone-width screen (about 390px) as well as desktop.
4. Commit with a clear message, push, and open a pull request describing what and why.

## Ground rules

- Keep it dependency-free: plain HTML, CSS and JS.
- Keep the black-and-white cinematic style. Reuse existing CSS variables and classes.
- Respect `prefers-reduced-motion`.
- Never commit secrets, member data, or personal information (names, photos) without the person's consent.
- Don't change `firestore.rules` without explaining the security impact in the PR.

## Good first issues

- Add a project card or event row
- Improve accessibility (contrast, focus states, labels)
- Wire the home-page contribution graph to the GitHub API
- Add the Learn, Open source, Partners and Blog pages
