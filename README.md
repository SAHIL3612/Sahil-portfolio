# Sahil Akhade — Personal Portfolio

A responsive, premium black-and-gold personal portfolio built with React, Vite and CSS.

## Included
- Home / personal introduction
- About and education (BCA, Computer Science / IT)
- Skills section (editable sample skill list)
- Project cards (placeholders until real projects are supplied)
- Introduction video placeholder
- GitHub link
- Contact section with LinkedIn placeholder link
- Responsive mobile navigation
- Vercel-ready Vite build

## Run locally

1. Install Node.js (LTS): https://nodejs.org/
2. Extract this project ZIP.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production site is generated in the `dist` folder.

## Deploy to Vercel

1. Create a GitHub repository and upload the contents of this folder.
2. Sign in at https://vercel.com/ using GitHub.
3. Select **Add New → Project** and import the repository.
4. Vercel should detect Vite automatically.
5. Use:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
6. Click **Deploy**.

No environment variables are required.

## Customize before publishing

- Replace the photo placeholder in `src/App.jsx` with your own image.
- Update the skills array and project cards in `src/App.jsx` with your real experience.
- Add your real email address and LinkedIn profile URL.
- Add an introduction video later in the video section.
- Review all personal details before making the site public.

## QR code and physical board

Do not print a QR code yet. First deploy the site and confirm the final public URL works on mobile. Then create a static QR code for that exact URL, test it from another phone, and place it in the board artwork. Keep the QR code high contrast with a clear white margin (quiet zone).

The sample QR code from any mockup is not a working code. This project intentionally does not include a fake QR code.
