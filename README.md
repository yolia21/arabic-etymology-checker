# Arabic Etymology Checker

An interactive, premium full-stack Next.js web application designed to trace the linguistic origins of words. It queries the public, unauthenticated **Wiktionary API** to analyze any word, detect whether it possesses an Arabic root, retrieve its original script and meaning, and map out its historical etymological progression.

## Features

- **Keyless & Unauthenticated**: Works out of the box with no API keys or configuration files required.
- **Linguistic Root Analysis**: Instantly checks if any word in any language has an Arabic root or origin.
- **Arabic Script Accentuation**: Highlights the Arabic root prominently with traditional calligraphy-like styling (utilizing the Amiri Google Font).
- **Etymological Timeline**: Renders a clean, visual timeline tracking the word's transition across historical languages.
- **Glassmorphism & Rich Aesthetics**: Features a modern dark theme, smooth neon violet/indigo gradients, interactive hover effects, and clean responsive layouts.
- **Error & Timeout Resilience**: Handles API responses gracefully with loading skeletons and error boundaries.

---

## Local Development Commands

To get started, simply follow the instructions below. **No environment variables are needed!**

### Option A: Standard Global NPM (Recommended if node/npm are in your path)

Install dependencies:
```bash
npm install
```

Run the local development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

### Option B: Using the Included Local Wrapper Scripts (For restricted environments)

If Node.js and NPM are not configured in your system path, you can run commands directly using the included workspace helper scripts:

Install dependencies:
```bash
# Windows PowerShell
.\npm.cmd install

# CMD Command Prompt
npm.cmd install
```

Start the local development server:
```bash
# Windows PowerShell
.\npm.cmd run dev

# CMD Command Prompt
npm.cmd run dev
```

---

## Project Structure

```
├── public/                 # Static assets
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── etymology/  # Backend Next.js API Route (fetching from Wiktionary)
│   │   │       └── route.ts
│   │   ├── components/
│   │   │   └── EtymologyResult.tsx # Card rendering & progression timelines
│   │   ├── globals.css     # Global styling, scrollbars, and Tailwind 4 theme
│   │   ├── layout.tsx      # Main layout (Outfit & Amiri font configs)
│   │   └── page.tsx        # UI container, inputs, skeleton loaders, and logic
├── tools/                  # Extracted local npm package (fallback)
├── npm.cmd                 # Helper wrapper for npm
├── npx.cmd                 # Helper wrapper for npx
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies & build scripts
```

## Deployment

This application is fully optimized for **Vercel** and can be deployed directly with zero configuration (no environment variables required).
