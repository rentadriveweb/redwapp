# Local image assets

This folder is populated by `npm run assets:download`, which pulls the real
photos from rentadrive.in's WordPress media library (see `scripts/image-manifest.mjs`
for the full source list) and saves them here — plus `.webp` and responsive
(`-480w.webp`, `-960w.webp`) variants if `sharp` is installed.

Run once before your first build:

```
npm install -D sharp   # optional but recommended, enables WebP output
npm run assets:download
```

The app's templates reference these files by local path (`assets/images/<key>.<ext>`),
so once this has run, the site no longer depends on the old WordPress site being online.

If you'd rather supply your own professional photography, just drop files in here
using the same filenames referenced in each component, or update the `ngSrc`/`src`
paths in the components to match your new filenames.
