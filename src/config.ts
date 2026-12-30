// Change this once a year. Everyone gets three new verses when it changes.
export const EDITION_YEAR = 2027;

export const SITE_NAME = "JKI Puri Marina Semarang";
export const SITE_TITLE = `Ayat Emas ${EDITION_YEAR} - ${SITE_NAME}`;
export const SITE_URL = "https://ayat-emas-jpm.vercel.app";

// "Bantuan Doa dan Penjelasan Ayat" opens WhatsApp with the number set in
// GATSBY_PASTOR_WHATSAPP (Vercel > Settings > Environment Variables). The
// button is hidden while it is empty.
export const PASTOR_NAME = "Pdt. Vincent";
export const PASTOR_WHATSAPP = (process.env.GATSBY_PASTOR_WHATSAPP ?? "").replace(/\D/g, "");
