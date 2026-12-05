# Fundo Mágico

**English** | [Português (Brasil)](README.pt-BR.md)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Gemini API](https://img.shields.io/badge/Gemini_API-4285F4?style=flat-square&logo=googlegemini&logoColor=white) ![Netlify](https://img.shields.io/badge/Netlify-007D80?style=flat-square&logo=netlify&logoColor=white)

An AI-powered web application that transforms text descriptions into creative backgrounds, applies the result directly to the website in real time, and displays reusable HTML and CSS.

## Live demo

**[Try Fundo Mágico](https://fundomagico.moacirk.com.br/)**

The main demo is hosted on Vercel. The [previous version on Netlify](https://fundosmagico.netlify.app/) remains online.

Describe a background, click **Gerar Background Mágico** (Generate Magic Background), and watch the website itself change. The generated background is temporary: it only exists in the current browser tab, does not modify project files, is not saved by the application, and disappears when the page is reloaded. You can also click **Restaurar fundo original** (Restore original background).

No visitor account is required for the application. The **Ver exemplo sem IA** (View example without AI) button works even when the free AI quota is unavailable. The application interface is currently in Brazilian Portuguese.

![Actual screenshot of Fundo Mágico with an aurora background applied to the page](docs/fundo-magico.png)

*Screenshot of the application running in Chrome, using the built-in aurora example without consuming the AI quota.*

## Features

- Generate backgrounds from natural-language descriptions.
- Apply backgrounds to the website itself in real time, without persistence across page reloads.
- Display reusable HTML and CSS.
- Restore the original background and explore local examples without AI.
- Responsive interface and an isolated decorative layer that does not execute generated scripts.
- Serverless integration with API key protection, validation, and rate limiting.

## Technologies

- HTML5, CSS3, and JavaScript
- Google Gemini API (Gemini 3.5 Flash-Lite)
- Vercel Functions and Netlify Functions (Node.js, serverless backend)
- Git and GitHub

## Project evolution — December 2026

When I first developed Fundo Mágico, I used n8n to handle communication with the AI. Once the credits for the original integration ran out, the webhook stopped working.

While reviewing my projects for my portfolio, I initially chose Puter.js to restore functionality. I then decided to migrate to the official Google Gemini API using Netlify Functions. My goal was to improve the visitor experience: generating a background no longer requires visitors to create an account with another service.

In this new phase, I introduced a serverless backend to communicate with the AI and protect the API key. I kept the original visual identity, response validation, request limits, and examples that work without AI. I adjusted the rendering to preserve the original concept: the generated HTML and CSS become the background of the website itself, in an isolated layer behind the controls rather than a separate preview window. The previous integrations remain part of the Git history.

## Architecture

Browser → POST /api/generate → Vercel Function → Google Gemini API → JSON (HTML and CSS) → temporary page background (isolated, script-free layer).

The `GEMINI_API_KEY` is stored as a secret in Vercel's environment variables with access to Functions. It must never be included in Git or frontend code. The default model is `gemini-3.5-flash-lite` and can be changed using the optional `GEMINI_MODEL` environment variable.

The limit of three requests per minute per IP on Vercel helps reduce abuse, but is not a global usage cap. Google and hosting providers have their own quotas, and free tiers may change. Descriptions are sent to Google and may be used to improve its services on the free tier. Do not submit personal or confidential information.

## Local development

Requirements: Node.js 22 and your own Gemini API key for real AI generation.

Clone the repository:

```bash
git clone https://github.com/MoacirK/spc-fundo-magico.git
cd spc-fundo-magico
```

- Run `node --test tests/generate.test.mjs` to test the backend using mocked responses without consuming the AI quota.
- Run `node scripts/build.mjs` to prepare the static `public/` directory.
- To run the backend locally, configure `GEMINI_API_KEY` in your local environment (never in Git) and use `npx netlify-cli dev`. To view the interface and built-in examples without AI, run `python3 -m http.server 8000`.

The original GitHub Pages site continues to offer local examples and a link to the Netlify version because GitHub Pages does not run serverless functions.

## Project structure

- `index.html` and `SRC/`: interface, styles, and dynamic background.
- `netlify/functions/generate.mjs`: main backend logic and secure API integration, used by Netlify.
- `api/generate.mjs` and `vercel.json`: Vercel adapter that reuses the same logic, and deployment configuration.
- `netlify.toml`: Netlify deployment configuration.
- `scripts/build.mjs`: prepares only the public files.
- `tests/generate.test.mjs`: automated tests.
- `docs/fundo-magico.png`: application screenshot.
- `README.md` and `README.pt-BR.md`: English and Brazilian Portuguese documentation.

Review the generated HTML and CSS before using them in other projects.
