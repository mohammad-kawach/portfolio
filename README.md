# Mohammad Kawash Portfolio

Mohammad Kawash’s software developer portfolio. The site brings together work experience, selected projects, education, skills, interests, and a contact form. This README is the project guide for setup, architecture, content edits, dependencies, and deployment. [Live portfolio](https://www.kawash.de/)

## Contents

- [Run locally](#run-locally)
- [Commands](#commands)
- [How the site works](#how-the-site-works)
- [File and content map](#file-and-content-map)
- [Edit and translate content](#edit-and-translate-content)
- [Search and social previews](#search-and-social-previews)
- [Configure EmailJS](#configure-emailjs)
- [Dependencies and external services](#dependencies-and-external-services)
- [Verify changes and deploy](#verify-changes-and-deploy)
- [Troubleshooting](#troubleshooting)

## Run locally

Use Git, Node.js **24.20.0**, and npm **11.19.0**. The project pins the local Node version in `.nvmrc` and declares compatible Node and npm versions in `package.json`. With nvm installed, run the following in a terminal. [Git installation](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) · [nvm installation](https://github.com/nvm-sh/nvm#installing-and-updating) · [Node.js downloads](https://nodejs.org/en/download)

```sh
git clone https://github.com/mohammad-kawach/portfolio.git
cd portfolio
nvm install
nvm use
node --version
npm --version
```

If npm reports a different version, install the pinned release with `npm install --global npm@11.19.0` under the selected Node version. Then install the project dependencies and start the dev server. [npm install](https://docs.npmjs.com/cli/v11/commands/npm-install/) · [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/)

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:4321/), or use the URL Astro prints if the port is occupied. Run `npm run dev -- --host` to test from another device on the local network. Setup uses the existing public EmailJS configuration by default. See [Configure EmailJS](#configure-emailjs) for using your own service.

## Commands

| Command | What it does |
| --- | --- |
| `npm ci` | Installs the exact package versions in `package-lock.json`. Use for fresh checkouts and automated builds. |
| `npm run dev` | Starts Astro with live updates as you edit files. |
| `npm run check` | Runs `astro check` for TypeScript and Astro template diagnostics. |
| `npm run lint` | Runs ESLint over source and config files. Warnings fail the command. |
| `npm run build` | Pre-renders the site, bundles browser scripts and styles, and writes the result to `dist/`. |
| `npm run preview` | Serves the current `dist/` locally. Build first. |
| `npm install <package>` | Adds a direct runtime dependency. Use `npm install -D <package>` for development tooling. Commit both package files after dependency changes. |

The dev server and production build transpile TypeScript. Run `npm run check` to catch type errors before publishing. [Astro CLI reference](https://docs.astro.build/en/reference/cli-reference/) · [Astro TypeScript guide](https://docs.astro.build/en/guides/typescript/)

## How the site works

1. **Build.** Astro uses file-based routing. `src/pages/index.astro` builds the single `/` route. Its layout supplies the document shell, English metadata, favicon, fonts, and icon stylesheet. Code between the `---` fences in `.astro` files runs as Astro renders the HTML. The main copy, section anchors, project markup, and external links are present in `dist/index.html`. [Astro pages](https://docs.astro.build/en/basics/astro-pages/) · [Astro components](https://docs.astro.build/en/basics/astro-components/)
2. **Browser.** The page’s processed `<script>` initializes the TypeScript modules for theme and language, navigation, and the contact form. These modules update the existing DOM. CSS Modules generate scoped class names for the portfolio and theme toggle. Astro builds responsive WebP variants of the portrait and project screenshots with explicit dimensions. The portrait loads eagerly and screenshots load near the viewport. The primary fonts are served from the site and icons are rendered inline in the static HTML. [Client-side scripts](https://docs.astro.build/en/guides/client-side-scripts/) · [CSS Modules in Astro](https://docs.astro.build/en/guides/styling/#css-modules) · [Astro images](https://docs.astro.build/en/guides/images/)
3. **Navigation.** The desktop sidebar links to sections on the same page. On mobile, the toggle updates `aria-expanded` and the menu’s `data-open` attribute. Selecting a section, clicking outside, or pressing Escape closes the mobile menu.
4. **Theme.** Automatic is the default. The page reads the system's `prefers-color-scheme` and applies it before the first paint. The browser stores the applied value under `theme` and the setting mode under `themeMode`. In automatic mode the page updates when the system changes. Using the sun/moon switch sets a manual preference that persists across visits. A saved `light` or `dark` setting from an earlier version is treated as manual. Clear both keys for this origin to restore automatic mode. [System color scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) · [Browser local storage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
5. **Language.** On the first visit, the page chooses the first supported language from the browser's preference list and stores `en`, `de`, or `ar` in the `language` key. Regional settings such as `de-DE` and `ar-SY` match their base language. English is the fallback and the build-time language. The floating selector shows **English**, **Deutsch**, and **العربية** in their own languages. Manual choices persist, and switching updates the document's language and direction without clearing form inputs. Click or tap outside the language menu to dismiss it. Arabic mirrors the layout, with the desktop sidebar on the right. [Browser language preferences](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/languages) · [HTML text direction](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir)
6. **Contact.** The submit button enables when a field contains a value. The form requires a name of at least two characters, a valid email address, and a message of at least ten characters. Field errors use the chosen language and focus moves to the first invalid field. A valid submission loads the EmailJS SDK on demand and disables the button while the request runs. Success clears the form. Failure keeps the fields available for retry. The alerts can be dismissed manually and clear after 20 seconds. [EmailJS browser SDK](https://www.emailjs.com/docs/sdk/installation/) · [EmailJS send API](https://www.emailjs.com/docs/sdk/send/)

## File and content map

| Path | Responsibility |
| --- | --- |
| `astro.config.ts` | Astro configuration. Sets the production site URL and static output in `dist/`. |
| `tsconfig.json` | Extends Astro’s strict TypeScript configuration and includes generated Astro types. |
| `eslint.config.js` | ESLint flat config for JavaScript, TypeScript, and Astro templates. |
| `package.json`, `package-lock.json`, `.nvmrc` | Commands, direct dependency ranges, exact resolved dependency tree, and local Node version. |
| `src/pages/index.astro`, `src/layouts/PortfolioLayout.astro` | Page composition, section order, document metadata, and initialization. |
| `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts` | Build-time endpoints for crawler instructions and the canonical page list. |
| `public/social-preview.png` | The 1200 × 630 social sharing image, served at `/social-preview.png`. |
| `src/components/Navigation.astro`, `Language.astro`, `ThemeToggler.astro` | Sidebar and mobile menu, language selector, and sun/moon theme control. |
| `src/components/About.astro`, `SocialIcons.astro` | Software engineering introduction, portrait, career highlights, selected work and CV actions, and profile links. |
| `src/components/Portrait.astro`, `ProjectScreenshot.astro`, `Icon.astro` | Responsive image sizes and loading hints, translated image descriptions, and inline icon markup. |
| `src/components/Experience.astro`, `ExperienceCompany.astro` | Employment history with locations, dates, documents, external project links, and links to the ProSaldo case studies. |
| `src/components/Projects.astro`, `src/utils/projects.ts` | MonKey Office and MonKey Reisekosten case studies with contribution lists and screenshots, followed by InfluenceNet Mini / Power Index Learning and its source link. |
| `src/components/Education.astro`, `MastersDegree.astro`, `BachelorsDegree.astro` | Master’s and bachelor’s degrees, university information, dates, and the master’s program link. |
| `src/components/Skills.astro`, `MySkills.astro` | Grouped lists for programming languages, databases, application development, data and machine learning, interface development, and engineering practices. |
| `src/components/Interests.astro`, `CodewarsBadge.astro` | Interests text, displayed as paragraphs separated by blank lines in the locale files, and a linked Codewars badge. |
| `src/components/Contact.astro`, `ContactForm.astro` | Direct email link, contact copy, field markup, validation messages, and delivery status. |
| `src/components/Awards.astro`, `Certificates.astro`, `Certificate.astro` | Hidden sections retained for future publication. Review placeholder entries and links before enabling them in `index.astro`. |
| `src/components/Localized.astro`, `src/i18n.ts`, `src/locales/*/translation.json` | Typed translation keys, default text, dictionaries, and bindings for language changes. |
| `src/scripts/navigation.ts`, `preferences.ts`, `contact-form.ts` | Browser behavior for the menu, persisted preferences, and validated email submission. |
| `src/utils/constants.ts` | Social URLs and icons, experience records, skill groups, and workflow keys. |
| `src/utils/emailjs.ts`, `src/env.d.ts`, `.env.example` | EmailJS public configuration, environment variable types, and local override template. |
| `src/styles/Portfolio.module.css`, `src/components/ThemeToggler.module.css` | Layout, responsive breakpoints, theme colors, accessibility rules, and switch styling. |
| `src/styles/fonts.css` | Self-hosted WOFF2 font declarations and fallback behavior while fonts load. |
| `src/assets/img/`, `src/assets/icons/` | Favicon, portrait, project screenshots, and technology icons. |

## Edit and translate content

- **Biography, descriptions, labels, and dates** go in `src/locales/{en,de,ar}/translation.json`. Keep the same keys in all three dictionaries. Project keys such as `projectMonkeyOffice.charts` are literal JSON keys that contain a dot. Blank lines in `InterestsDescription` become separate paragraphs.
- **CV, profile links, direct contact email, skill groups, and work history** are in `src/utils/constants.ts`. Work entries follow the object order. Each entry can include an external project URL or links to case studies. Skills accept a technology name or a label translated through the locale files.
- **Product case studies** use the typed array in `src/utils/projects.ts`. Each entry supplies a stable section anchor, a translated headline and product description, labeled contributions, screenshots with translated alt text, and a public product link. The ProSaldo experience entry uses the same anchors. Update the independent research summary and labels in the locale files and its source link in `Projects.astro`.
- **New translated markup** uses `<Localized as="p" message="SomeKey" />` for a text-only element. The default tag is `span`, which also works inside mixed text. Use `translatedAttribute("aria-label", "SomeKey")` for translated `alt`, `aria-label`, `placeholder`, and `title` attributes. These bindings let the browser update text without replacing interactive controls. Add the English key first so TypeScript can check references to it.
- **New selectable languages** need a complete JSON dictionary and an entry in both `messages` and `selectableLanguages` in `src/i18n.ts`. Set the native menu label and direction in the selector entry, then review the mobile and desktop layout.
- **Visual changes** start with `--portfolio-*` and `--dark-theme-*` in the portfolio stylesheet. Check the content around the `768px` tablet and `992px` desktop breakpoints. The case studies sit side by side when the available width allows two `22rem` cards and the gap between them. The research card spans the width below them.

## Search and social previews

The `site` setting in `astro.config.ts` points to `https://www.kawash.de/`, the HTTPS host Vercel serves after redirecting `kawash.de`. It supplies the homepage canonical link, Open Graph URLs, structured profile URLs, and sitemap. If the production domain changes, update that setting and rebuild. The static `/robots.txt` points crawlers to `/sitemap.xml`, which lists the homepage. Section anchors and the browser language preference share that URL. [Google canonical URL guide](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Google sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

In the `kawash.de` domain property in Search Console, submit `https://www.kawash.de/sitemap.xml` and inspect `https://www.kawash.de/` after deployment. The live test checks whether Google can fetch and index the current page. The main URL Inspection result reports whether Google has indexed it and which canonical URL Google selected. Request indexing once after a successful live test if the homepage is missing from Google. [Google URL Inspection](https://support.google.com/webmasters/answer/9012289) · [Request a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

`PortfolioLayout.astro` supplies the English title and description, the Open Graph and X card tags, and `ProfilePage` JSON-LD with a `Person` entity. The page title and structured profile use the English `profession` translation key, which also supplies the visible profile title. Search and social metadata use English for the single crawlable homepage. Visitors can switch between English, German, and Arabic on that URL. [Open Graph protocol](https://ogp.me/) · [Profile page structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page) · [Localized URLs](https://developers.google.com/search/docs/specialty/international/localized-versions)

Replace `public/social-preview.png` to update the share card. If the image size, type, or content changes, update the corresponding meta tags in the layout. After building, check that `dist/index.html` contains an absolute canonical and image URL, that `dist/robots.txt` points to the generated sitemap, and that the sitemap contains the canonical URL. Open `/social-preview.png` in the local preview to inspect the image. After deployment, check the page URL with a sharing inspector to confirm the published card. [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/)

## Configure EmailJS

The site uses the portfolio’s existing public EmailJS service, template, and public key when all override variables are empty. To use your own configuration, create an email service and a template in the EmailJS dashboard, then copy the example and fill in all three values. [Connect an email service](https://www.emailjs.com/docs/tutorial/adding-email-service/) · [Create an email template](https://www.emailjs.com/docs/tutorial/creating-email-template/)

```sh
cp .env.example .env
```

| Variable | Where to get it |
| --- | --- |
| `PUBLIC_EMAILJS_SERVICE_ID` | The ID of the connected service in EmailJS. |
| `PUBLIC_EMAILJS_TEMPLATE_ID` | The ID of the template used for messages from the portfolio. |
| `PUBLIC_EMAILJS_PUBLIC_KEY` | The public key from the EmailJS account settings. |

The template receives `{{from_name}}`, `{{reply_to}}`, and `{{message}}`. Set the template’s recipient to the destination inbox and its Reply-To value to `{{reply_to}}`. A submission sends those three values from the visitor’s browser to EmailJS. Use a test template and inbox for live delivery checks. If your account restricts origins, include the development and deployed origins you plan to use. [Template variables](https://www.emailjs.com/docs/user-guide/dynamic-variables-templates/) · [EmailJS origin allowlist](https://www.emailjs.com/docs/faq/can-i-add-my-domain-to-allowlist/)

Astro exposes `PUBLIC_*` values in the browser bundle. Use EmailJS public identifiers in these settings and keep private keys in the provider’s dashboard. Restart the dev server after editing `.env`. For a deployed site, add the same settings to the host’s build environment and rebuild. [Astro environment variables](https://docs.astro.build/en/guides/environment-variables/) · [EmailJS public key](https://www.emailjs.com/docs/faq/is-it-okay-to-expose-my-public-key/)

## Dependencies and external services

The versions below identify the major versions used by the project. `package-lock.json` records the exact versions and the full transitive dependency graph. Run `npm ls --depth=0` for direct packages and `npm explain <package>` to find why a transitive package is installed. [npm lockfiles](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) · [npm explain](https://docs.npmjs.com/cli/v11/commands/npm-explain/)

| Package | Role in this project | Documentation |
| --- | --- | --- |
| `astro` 7 | Runtime and build framework. Resolves pages and components, prepares CSS and assets, and emits static HTML and browser bundles. | [Astro docs](https://docs.astro.build/en/) |
| `@emailjs/browser` 5 | Browser SDK loaded on valid form submission. Sends the form values to an EmailJS template and returns the delivery request status. | [EmailJS SDK](https://www.emailjs.com/docs/sdk/send/) |
| `@fontsource-variable/mulish` 5 | Supplies the variable Latin body font as a local WOFF2 asset. | [Mulish](https://fontsource.org/fonts/mulish) |
| `@fontsource-variable/noto-sans-arabic` 5 | Supplies the local variable Arabic font for Arabic text. | [Noto Sans Arabic](https://fontsource.org/fonts/noto-sans-arabic) |
| `@fontsource/saira-extra-condensed` 5 | Supplies the local 500 and 700 weight fonts for Latin headings. | [Saira Extra Condensed](https://fontsource.org/fonts/saira-extra-condensed) |
| `@fortawesome/free-brands-svg-icons` 6 | Supplies social and technology brand icons as SVG paths rendered by Astro. | [Font Awesome SVG icons](https://docs.fontawesome.com/web/add-icons/bare-svg) |
| `@fortawesome/free-solid-svg-icons` 6 | Supplies the language control, status, award, and skill icons as SVG paths rendered by Astro. | [Font Awesome SVG icons](https://docs.fontawesome.com/web/add-icons/bare-svg) |
| `@astrojs/check` 0.9 | Development dependency that supplies diagnostics for `.astro` and TypeScript files through `astro check`. | [Astro check](https://docs.astro.build/en/reference/cli-reference/#astro-check) |
| `typescript` 6 | Development dependency that provides type checking for component props, translation keys, config, and browser modules. The browser receives compiled JavaScript. | [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) |
| `eslint` 10 | Development dependency that runs the source checks in `eslint.config.js`. | [ESLint configuration](https://eslint.org/docs/latest/use/configure/) |
| `@eslint/js` 10 | ESLint’s recommended rules for JavaScript config files. | [ESLint shared configurations](https://eslint.org/docs/latest/use/configure/configuration-files#using-predefined-configurations) |
| `eslint-plugin-astro` 3 | ESLint parser integration and Astro template rules for `.astro` files. | [eslint-plugin-astro](https://github.com/ota-meshi/eslint-plugin-astro) |
| `typescript-eslint` 8 | Parser and recommended rules for TypeScript source files. | [typescript-eslint](https://typescript-eslint.io/getting-started/) |
| `vite` 8 | Astro’s transitive build tool. Provides the local development pipeline, TypeScript transpilation, browser bundling, CSS Modules, and asset URL resolution. | [Vite guide](https://vite.dev/guide/) |

| Browser resource or service | How it is used | Documentation |
| --- | --- | --- |
| Codewars | `CodewarsBadge.astro` displays the public profile’s remote badge and links to the profile. | [Codewars profile badges](https://www.codewars.com/users/mohammad-kawash/badges) |
| Bootstrap-style CSS | The checked-in stylesheet supplies the grid, spacing, navigation, and responsive utility rules used by the markup. Astro serves this stylesheet as project CSS. | [Bootstrap breakpoints](https://getbootstrap.com/docs/5.3/layout/breakpoints/) |
| Vercel | Hosts the existing public portfolio URL. The Astro build can also be served by a generic static host. | [Deploy Astro to Vercel](https://docs.astro.build/en/guides/deploy/vercel/) |

The inline icons are from Font Awesome Free by Fonticons, Inc. [Font Awesome Free license](https://fontawesome.com/license/free)

The skills and project cards also name technologies such as React, Laravel, Python, and NumPy as portfolio content. The package table describes the site itself.

## Verify changes and deploy

```sh
npm ci
npm run check
npm run lint
npm run build
npm run preview
```

Check the output at the preview address Astro prints. Confirm the named sections and images render, the mobile menu opens and closes, and the theme and language persist after reload. In a fresh browser session, try German with a dark system theme. Select Arabic and confirm the sidebar and language menu mirror correctly at desktop and mobile widths. Switch languages while the contact form has input and confirm the values stay in place. Check empty, invalid, and valid form states. Use a test EmailJS account or intercept the request to verify pending, success, and failure states without contacting the portfolio inbox.

Run Lighthouse against the production preview using the same preset and throttling for each comparison. Check mobile and desktop, focusing on LCP, CLS, and bytes transferred. Review heading order and contrast in both themes. Browser settings and network conditions affect the lab scores. [Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring) · [Optimizing layout shifts](https://web.dev/articles/optimize-cls)

For Vercel, import the repository, select the Astro framework preset, and set Node.js to the **24.x** major. Use `npm run build` for the build command and `dist` for the output directory if Vercel requests overrides. Set any EmailJS overrides in the environment for the deployment you want to test, then redeploy. For another static host, publish the contents of `dist/` and serve `index.html` at the site root. The static output contains the HTML, bundled scripts, styles, and local assets. [Astro on Vercel](https://docs.astro.build/en/guides/deploy/vercel/) · [Vercel Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)

## Troubleshooting

| Symptom | Check |
| --- | --- |
| `npm ci` reports a runtime or engine mismatch | Run `nvm use`, then confirm `node --version` and `npm --version` match the setup above. |
| `npm ci` reports inconsistent dependency metadata | If the dependency edit is intentional, run `npm install` and commit the updated lockfile with `package.json`. |
| Local changes appear in dev but preview shows an old version | Run `npm run build` again, then refresh the preview. |
| Preview exits on startup | Build first and check whether the environment can open a local listening port. Try `npm run preview -- --port 4322` if the default port is busy. |
| The site reopens with a saved theme or language | Change the preference through the UI or clear the `theme`, `themeMode`, and `language` keys for that origin in browser storage. |
| Copy stays in English after choosing German | Check that the key exists in all three dictionaries and the markup uses `Localized` or `translatedAttribute`. |
| The contact form reports an error | Check all three EmailJS settings, the service and template in the dashboard, any origin restriction, and the request status in the browser’s Network panel. Restart dev or rebuild after editing settings. |
| An image, a font, or the Codewars badge fails to load | Check the site's `/_astro/` requests and the external badge request to Codewars in the browser's Network panel. |
