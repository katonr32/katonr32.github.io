// Serves dist/ in the foreground for the tests. `astro preview` puts itself in the background
// when it detects a coding agent, which leaves Playwright without a process to stop.
import { preview } from 'astro';

const server = await preview({ server: { port: 4321 }, logLevel: 'error' });
await server.closed();
