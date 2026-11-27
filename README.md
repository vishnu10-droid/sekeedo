# SKEEDO — Industrial Safety Footwear

## Run locally in VS Code

1. Extract the standalone ZIP and open its folder in VS Code.
2. Install Node.js and npm (or Bun).
3. Run `npm install` once with an internet connection.
4. Run `npm run dev` and open the local address printed in the terminal.

This is a web application: open it through the local development server, not by double-clicking a source file.
After dependencies are installed, the standalone ZIP serves all photos and fonts locally without an internet connection.

## Included photography

Ten generated, optimized 1536 × 1024 WebP photographs are committed as real files in `public/images/`:

- `footwear-hero.webp`
- `workshop.webp`
- `titan.webp`
- `aero.webp`
- `forge.webp`
- `construction.webp`
- `manufacturing.webp`
- `automotive.webp`
- `engineering.webp`
- `logistics.webp`

Image references use `/images/` paths, not remote image URLs. The standalone delivery also includes the original fonts under `public/fonts/`; hosted previews use managed font assets.

## Preserved website

Home, About, Products, Technology of Safety, Industries, Distributor, Contact, FAQ, Blog, and Gallery are preserved. Product filters, detail dialogs, gallery viewing, and navigation remain intact.

Contact and distributor forms remain presentation-only as in the uploaded project: they do not send or store messages. No new business services were added.

Built with TanStack Start, React, TypeScript, Tailwind CSS, and Vite.
