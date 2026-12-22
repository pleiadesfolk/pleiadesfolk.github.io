# Previewing /notes/ with Quartz

`/notes/` is built by [Quartz](https://quartz.jzhao.xyz), separately from the rest of the
site (Jekyll). This is how to see your drafts on your own computer before publishing.

Quartz itself lives outside this repo, in `~/notes`. It reads the drafts straight from
this repo's `notes/` folder.

## Start the preview

```bash
cd ~/notes && npx quartz build --serve --port 8080
```

Wait for "Started a Quartz server", then open <http://localhost:8080>. Leave the terminal
open while you work: saving a note in Obsidian rebuilds the page and refreshes the browser.

To stop it, press `Ctrl+C` in that terminal.

## Good to know

- **No password locally.** The password is only added when the site is published. While the
  preview runs, others on the same Wi-Fi may be able to open it, so stop it on public networks.
- **What doesn't show up:** notes with `draft: true`, and anything in `templates/` or
  `private/`. (If you edit a template while the preview is running, it may appear until you
  restart the preview. It won't be published.)
- **Publishing** happens when you push `main` to GitHub. Don't use `npx quartz sync`: it
  pushes the `~/notes` folder to a different repo.

## After changing how /notes/ looks

Changes to `quartz.config.yaml` are picked up by themselves. The other files in `_quartz/`
are copies. After editing them, stop the preview (copying while it runs can crash it), copy
them over, then start it again:

```bash
cd ~/pleiadesfolk.github.io/_quartz && cp quartz.ts ~/notes/ && cp custom.scss ~/notes/quartz/styles/ && cp components/*.tsx ~/notes/quartz/components/ && cp ../assets/gitbook/images/favicon.png ~/notes/quartz/static/icon.png && mkdir -p ~/notes/quartz/og-fonts && cp ../assets/gitbook/fonts/Story_Script/StoryScript-Regular.ttf ../assets/gitbook/fonts/Old_Standard_TT/OldStandardTT-Regular.ttf ~/notes/quartz/og-fonts/
```

If the page looks half-updated, hard-refresh it (`Cmd+Shift+R`).

## If something goes wrong

- **"Port 8080 is already in use":** a preview is already running; try
  <http://localhost:8080>. To run a second one, add `--port 8082 --wsPort 3003`.
- **"command not found: npx":** install [Node.js](https://nodejs.org) 22 or newer.
- **Warnings about Excalidraw, or notes "not yet tracked by git":** safe to ignore, unless
  you use Excalidraw drawings.
- **Quartz stops with an error:** read the "Reason" line. It's often a typo in the
  settings between the `---` lines at the top of a note.

## Setting up on a new computer

You need [Node.js](https://nodejs.org) 22 or newer, and this repo in your home folder. The
long code is the Quartz version the live site uses (`QUARTZ_REF` in
`.github/workflows/pages.yml`).

```bash
git clone https://github.com/jackyzha0/quartz.git ~/notes
cd ~/notes
git checkout 97a2d05f80c4c50534959b1d0d41cc4b3895625e
rm -rf content
ln -s ~/pleiadesfolk.github.io/notes content
ln -sf ~/pleiadesfolk.github.io/_quartz/quartz.config.yaml quartz.config.yaml
npm ci
```

Then run the copy command from "After changing how /notes/ looks", and start the preview.
