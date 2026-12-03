/* global process */
// The commit this deployment was built from. Never cached, so it can't report
// a build that is no longer live. `process` is declared global because this
// file runs on the server and the linter is set up for the browser.
export default function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store, max-age=0');
  response.status(200).json({ build: process.env.VERCEL_GIT_COMMIT_SHA || 'dev' });
}
