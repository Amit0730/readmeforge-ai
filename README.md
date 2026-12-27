# ReadmeForge AI

Writes a first README for a project. It reads a public GitHub repository, or takes details that you type in, and builds a README from what it finds.

> **Status:** the app does not start at the moment. See [known issues](#known-issues).

## What it does

- Reads the description, languages, licence, files and settings of a public repository through the GitHub API
- Recognises languages, frameworks, databases and tools from the files
- Finds install, start and build commands and the variables in `.env.example`
- Four templates: developer, portfolio, open source and minimal
- A Markdown editor with a preview
- A quality score, warnings about missing parts, and badges that you can turn on and off
- Earlier versions, kept in your browser
- Copy the README or download it as `README.md`
- An optional assistant that uses Gemini

Only the assistant uses AI. The README itself is built with fixed rules in `src/lib/readme-generator.ts`, so check the text before you publish it.

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Amit0730/readmeforge-ai.git
cd readmeforge-ai
npm install
npm run dev
```

Open http://localhost:3000.

Both settings are optional. Put them in a file named `.env.local` and never commit it.

| Variable | Purpose |
| --- | --- |
| `GITHUB_TOKEN` | More requests per hour to the GitHub API. A token without any permissions is enough for public repositories |
| `GEMINI_API_KEY` | Turns on the assistant. Your README and project details are then sent to Google |

## Known issues

- **The pages do not build.** `src/app/page.tsx` and `src/app/dashboard/page.tsx` import a `Github` icon that `lucide-react` 1.x no longer has. Replace that icon to start the app.
- The assistant asks for `gemini-2.0-flash`, which Google has [shut down](https://ai.google.dev/gemini-api/docs/changelog). Change the model name in `src/app/api/ai-assist/route.ts`.
- Private repositories are not supported. Type the details in instead.

## Where to find things

| File | Contents |
| --- | --- |
| `src/lib/github.ts` | Reads the repository |
| `src/lib/tech-detector.ts` | Recognises technologies |
| `src/lib/readme-generator.ts` | Templates, quality score and badges |
| `src/app/dashboard/page.tsx` | The dashboard |

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS, Zustand, CodeMirror, react-markdown
