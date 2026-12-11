# Nuxt Minimal Starter

## API proxy

Browser requests use this app's `/api/*` path. The server forwards only the
allow-listed web operations to `GLASS_SQUID_API_BASE` and injects
`GLASS_SQUID_API_PROXY_KEY` and `GLASS_SQUID_WEB_PROXY_KEY`. Set all three
variables from `.env.example` on the server only; never expose either key to
the browser or logs.

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
