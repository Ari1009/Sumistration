# Sumistration

My manga art portfolio, made to read like a printed manga: ink, screentone, slanted panels and three volumes of art to browse and download as wallpapers.

Live at https://sumistration.vercel.app

## Add a picture

1. Put the file in `art/phone`, `art/laptop` or `art/profile` (PNG, JPG or WebP).
2. Name it the way it should appear: `moon-girl.png` shows as "Moon girl".
3. Push to `main`. Vercel makes the small fast copies and publishes the site.

Pictures appear in file-name order. A number at the start sets the place and isn't shown: `01-mirage.png` comes first and becomes the volume's cover.

You can also do this on GitHub without any tools: open the folder, choose **Add file**, then **Upload files**.

## How it works

There is no database and no server. `scripts/art.mjs` runs before every build, saves each picture in up to three WebP sizes plus a clean full-size file (without hidden camera details), and writes the list the site reads.

- React, TypeScript and Vite
- Plain CSS for the design and the motion
- sharp for the pictures
- react-easy-crop, loaded only when a picture is opened

## Run it

```bash
npm install
npm run dev
```
