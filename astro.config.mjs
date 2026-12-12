import { defineConfig } from 'astro/config';

// Served from the web root of the CU server (atoc03), built and published by a cron job there.
// When the site moves from the staging hostname to skywatch.colorado.edu, change `site`.
export default defineConfig({
  site: 'https://skywatch-test.colorado.edu',
  trailingSlash: 'ignore',
});
