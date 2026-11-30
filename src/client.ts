import { createClient } from "@sanity/client";

// Sanity only accepts browser requests from origins on its CORS list
// (localhost:5173 in development). When the dev server is opened from another
// address, e.g. a phone on the same network, go through the dev server's
// proxy instead (see vite.config.ts).
const useDevProxy =
  import.meta.env.DEV &&
  !["localhost", "127.0.0.1"].includes(window.location.hostname);

const client = createClient({
  projectId: "iarvujrb",
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-01-16",
  ...(useDevProxy && {
    apiHost: `${window.location.origin}/sanity-api`,
    useProjectHostname: false,
  }),
});

export default client;
