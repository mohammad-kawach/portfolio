# Mohammad Kawash Portfolio

Full-stack software developer portfolio built with React and Vite.

Live site: <a href="https://mohammadkawash.vercel.app/" target="_blank">mohammadkawash.vercel.app</a>

## Scripts

Use Node.js 26.14.0 LTS and npm 12.2.3:

```sh
nvm install
nvm use
npm install --global npm@12.2.3
npm ci
```

Node is pinned in `.nvmrc`; `package.json` declares the supported Node/npm
versions and package manager. Commit `package-lock.json` with dependency updates.

ESLint stays on 9.x while `eslint-plugin-react` does not support ESLint 10.

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run lint` runs ESLint.
