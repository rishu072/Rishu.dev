# Rishu Rajan | Portfolio

## Run in VS Code

Open the folder containing package.json. Use Node.js 22 and run these commands in the terminal.

```powershell
npm install
npm run dev
```

Open [localhost](http://localhost:3000). All personal content, contact details, navigation labels and project links live in [app/content.ts](app/content.ts). An empty project URL hides its link. The portrait and downloadable PDF live in public.

## Verify

```powershell
npm run typecheck
npm run build
```

The production build creates a static site in out. Run the following to preview it locally.

```powershell
npx serve out
```

## Deploy on Vercel

Import the project folder from a Git repository and select the Next.js preset. Keep the default install and build settings. No environment variables are needed. Alternatively, run `npx vercel` from the project folder for a preview deployment.

The résumé is available to every visitor. Check the contact details in the PDF before publishing. The header waveform toggles reduced motion and saves that choice in the visitor’s browser.

