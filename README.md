# luigi-bozzoli.github.io

My portfolio, built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # local site, drafts included
npm run build    # type check and production build
```

- **Email and analytics:** fill in `src/config.ts`.
- **New blog post:** add a `.md` file to `src/content/blog/` with `title`, `description` and `date`. The Blog menu item appears with the first post.
- **Case study:** `src/content/projects/brawlstats.md` is a draft. Remove `draft: true` to publish it.
- **Publishing:** each push to `main` deploys through GitHub Actions. In the repository settings, set Pages > Source to "GitHub Actions" first.
