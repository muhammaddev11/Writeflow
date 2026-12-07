# WriteFlow — deployment package

This package keeps the original WriteFlow visual design, CSS, layout, tool names and page structure. The changes focus on correctness, safer API handling, current model defaults, privacy wording and deployment instructions.

## What is included

- Original WriteFlow interface and responsive styling retained.
- Four working AI tools: AI Rewriter, Natural Tone, Grammar Checker and Paraphraser.
- Server-side Gemini integration; API keys stay in Vercel environment variables.
- Optional Groq fallback.
- Input size checks, allowlisted tone/language values, bounded provider output and request timeout.
- 6 requests per minute and 15 requests per UTC day per IP.
- Optional Upstash Redis for shared rate limits across serverless instances. Without it, the fallback is per serverless instance and is not a strong production-wide limit.
- Existing five static SEO articles, sitemap and robots endpoint retained.
- Privacy and Meaning Lock wording corrected so it does not promise what an AI provider cannot guarantee.
- Removed the fake `hello@example.com` contact address. Set `contactEmail` in `public/config.js` if you want a public email address shown.

## Deploy on Vercel (no coding required)

1. Extract this ZIP on your computer.
2. Open the `aiwriter` folder. Upload its contents to a new GitHub repository (not the ZIP file itself).
3. Sign in to Vercel and choose **Add New → Project**.
4. Import the GitHub repository. The project is configured to serve the `public` folder and the `api` serverless functions. Choose the **Other** framework preset if Vercel asks; leave the Build Command empty.
5. Before testing the AI, open **Project → Settings → Environment Variables** and add:
   - `GEMINI_API_KEY` = your private Google AI Studio API key.
   - `GEMINI_MODEL` = `gemini-3.5-flash-lite` (the default in this package).
6. Click **Deploy** or redeploy after adding environment variables.
7. Open the Vercel URL and test all four tools with a short, non-sensitive sample.

Google AI Studio: https://aistudio.google.com/app/apikey

The selected Google free-tier model is documented with free-tier usage, but the provider may use submitted content to improve its products under free-tier terms. Do not submit sensitive or confidential material. See the current [Gemini API pricing and data-use details](https://ai.google.dev/gemini-api/docs/pricing).

**Important:** never paste your API key into this chat, `config.js`, `app.js`, or any file inside `public/`. Put it only in Vercel Environment Variables. Free-tier availability and quotas depend on Google's current account, region and usage policies. A free API tier is not an unlimited service.

## Optional protection and fallback

### Upstash rate-limit database (recommended before public launch)

The included fallback limiter runs inside individual serverless instances. Vercel can run multiple instances, so this fallback is best-effort only. For a shared limit:

1. Create a free Redis database in Upstash.
2. Copy its REST URL and REST token.
3. Add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to Vercel Environment Variables.
4. Redeploy.

The API enforces 6 requests per minute and 15 requests per UTC day per IP when shared rate limiting is configured. Provider quotas may be lower than this application limit.

### Optional Groq fallback

If you create a Groq API key, add `GROQ_API_KEY`. The default model is `openai/gpt-oss-120b`. Groq usage limits and pricing depend on your account; do not assume it is unlimited or free. If Gemini is available and working, you do not need to configure Groq.

## After deployment: check these URLs

Replace `YOUR-PROJECT` with the Vercel project hostname:

- `https://YOUR-PROJECT.vercel.app/`
- `https://YOUR-PROJECT.vercel.app/tools`
- `https://YOUR-PROJECT.vercel.app/blog/`
- `https://YOUR-PROJECT.vercel.app/robots.txt`
- `https://YOUR-PROJECT.vercel.app/sitemap.xml`

Submit the sitemap in Google Search Console once the site is public.

## Known limitations — please read

- I cannot create your private API key or sign in to your Vercel account for you. You must add the key yourself in Vercel.
- The AI provider may have daily quotas, regional restrictions, temporary outages or policy changes. This cannot be guaranteed away in code.
- Without Upstash, per-instance memory rate limiting is only best-effort.
- The app's main interface is client-rendered. The five blog articles are static HTML; the main app's search indexing can be improved further with dedicated pre-rendered landing pages.
- Meaning Lock is a prompt-based safeguard, not a mathematical guarantee. Review facts, names, numbers and dates before using important text.
- Do not submit passwords, private student records, medical details or other sensitive information.

Vercel Hobby is intended for personal, non-commercial use; check the current plan terms if the project later becomes commercial. This is a deployment-ready code package, not a promise of zero bugs, unlimited free AI usage, or guaranteed search rankings. Run the checks above after deploying.
