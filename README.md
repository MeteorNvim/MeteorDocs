# MeteorDocs

Documentation site for [MeteorNvim](https://github.com/MeteorNvim/MeteorNvim), live at https://meteornvim.github.io/MeteorDocs.

Built with [Nuxt](https://nuxt.com), [Nuxt Content](https://content.nuxt.com) and [m3ui-vue](https://m3ui.dev) (Material Design 3), generated as a static site.

## Development

Needs Node 22.5+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000/MeteorDocs/
pnpm generate   # static site in .output/public
```

## Writing docs

Pages are Markdown files in `content/`. The number prefix sets the order in the sidebar and is not part of the URL (`content/2.editor/1.maps.md` → `/editor/maps`). Each folder's `.navigation.yml` sets the sidebar group title.

Besides regular Markdown, pages can use:

- `:keys{k="Ctrl+S"}`: keys; `+` joins a chord, spaces separate a sequence (`:keys{k="Space s v"}`)
- `::callout{type="warning" title="..."}` … `::`: a note (`info`, `success`, `warning`, `error`)
- `:doc-video{src="/images/themes.mp4"}`: a looping video
- `::image-row` … `::`: images side by side
- ```` ```lua [file.lua] ```` : a code block with a file name

Images go in `public/images/` and are referenced as `/images/name.png`.

Pushing to `main` deploys the site.

`content/3.changelog.md` is a copy of MeteorNvim's `CHANGELOG.md`: update it there and copy it over when releasing.
