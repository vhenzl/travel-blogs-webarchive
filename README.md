# Travel blog archives

One Astro project generates the Czech travel diaries for Madrid 2011, Norsko 2012, and Itálie 2013. The site titles, accent colors, header photos, and public URLs are configured in `archive.config.mjs`.

## Develop and build

Use Node.js 22.23.4 or newer and pnpm.

```sh
pnpm install
pnpm dev
pnpm check
pnpm build
```

`pnpm dev` starts all three sites on localhost. Pass an archive name to either command to work on one site, for example `pnpm dev norsko12` or `pnpm build norsko12`.

| Archive | Local port | Static output | Public domain |
| --- | --- | --- | --- |
| `madrid11` | 4321 | `dist/madrid11/` | `madrid11.henal.net` |
| `norsko12` | 4322 | `dist/norsko12/` | `norsko12.henal.net` |
| `italie13` | 4323 | `dist/italie13/` | `italie13.henal.net` |

Deploy each output directory at the root of its own domain. The output uses directory indexes, so the host should serve `index.html` for directory URLs.

## Content and routes

`content/<archive>/posts/YYYY-MM-DD/HH-MM.md` becomes `/YYYY-MM-DD/HH-MM`. The day route `/YYYY-MM-DD` lists just that day's entries. The folder and filename provide the displayed local date and time. The exported timestamp supplies the machine-readable date.

Each `content/<archive>/pages/<slug>.md` file becomes `/<slug>` and appears in the main menu in slug order. The `title` frontmatter field supplies the page heading and menu label. It defaults to the slug.

The homepage and day indexes use the archive's meta description. Individual posts and standalone pages can set their own meta description with a `description` frontmatter field.

Photos from `content/<archive>/images/` are available at their original `/images/` paths, and Astro generates responsive versions for the articles. The frontmatter retains each post's `wpUrlPath` for a future hosting redirect configuration.
