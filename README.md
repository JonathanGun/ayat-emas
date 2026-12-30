# Ayat Emas

Yearly Bible verses for JKI Puri Marina Semarang: type your name, choose one of three verses, then save or share the picture. The same name can also write three prayer points and save them as a picture.

Live at https://ayat-emas-jpm.vercel.app (Vercel deploys every push to `master`).

## Yearly update

1. Change `EDITION_YEAR` in `src/config.ts`. Everyone gets three new verses.
2. Add verses to `src/static/scriptures.json` (Alkitab Terjemahan Baru). Each `verse` reference must be unique.
3. Replace the two backgrounds in `src/images` and update the file names in `src/styles/global.css` and `src/utils/card.ts`:
   - portrait, 1080x1920, also used in the saved picture
   - wide, 1920x1080, for laptops and tablets on their side

   Keep the middle calm and dark enough for cream text, and each file under about 300 KB.

## How the verses are chosen

Each verse gets a score from name + year + reference, and the three highest scores are shown. The same name and year always give the same three, whatever the capitals or extra spaces. Add verses before the new edition goes live: afterwards, each added verse changes the choices of about 2 in 100 people, so 10 verses change about 20 in 100. A verse someone already chose on their phone stays theirs.

## Pastor's WhatsApp number

The number is not in this repository. It comes from the environment variable `GATSBY_PASTOR_WHATSAPP`, digits only and starting with 62. Set it in Vercel under Settings > Environment Variables, then redeploy, because it is read when the site is built. To see the button on your own computer, put `GATSBY_PASTOR_WHATSAPP=62...` in `.env.development`, which git ignores. Without the variable the button is hidden.

## Links to one verse

`/?nama=Budi+Santoso&tahun=2027&ayat=matius-6-22` opens that person's verse. Bagikan and the WhatsApp message use this link, and the address bar shows it too. A link from another year opens the normal first page.

## Three prayer points

"Tulis 3 Pokok Doa" on the first page opens three text boxes. What people type is saved in their own browser only (localStorage, per name and year), and never sent anywhere or put in a link. "Selesai" turns it into a picture they can save. The fixed words and the Bible verse are in `src/config.ts`.

## Commands

```shell
npm install
npm run develop   # http://localhost:8000
npm run typecheck
npm run build
```
