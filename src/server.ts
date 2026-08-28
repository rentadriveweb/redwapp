import 'zone.js/node';
import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse
} from '@angular/ssr/node';
import express from 'express';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

// Serve static files (with long cache, since Angular fingerprints filenames)
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false
  })
);

// All other routes render via Angular's server-side app
app.use('/**', (req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

/**
 * Start the Node server only when this file is run directly (e.g. `node server.mjs`
 * for standalone SSR hosting) — NOT when it's imported as a module, which is what
 * Angular's own prerenderer does at build time. Without this guard, every parallel
 * prerender worker would try to bind the same port and collide.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => {
    console.log(`Rent A Drive SSR server listening on http://localhost:${port}`);
  });
}

// Required export: Angular's builder looks for this to prerender/render on demand
// (and to run SSR under serverless/edge functions if ever needed).
export const reqHandler = createNodeRequestHandler(app);
