// Change this once a year. Everyone gets three new verses when it changes.
export const EDITION_YEAR = 2027;

export const SITE_NAME = "JKI Puri Marina Semarang";
export const SITE_TITLE = `Ayat Emas ${EDITION_YEAR} - ${SITE_NAME}`;
export const SITE_URL = "https://ayat-emas-jpm.vercel.app";

export const SHARE_TEXT = `Ini ayat emasku tahun ${EDITION_YEAR}, yuk cek ayat emasmu juga!`;

// "Chat Pdt. Vincent" opens WhatsApp with this number (digits only, starting
// with 62). The button is hidden while the number is empty.
export const PASTOR_NAME = "Pdt. Vincent";
export const PASTOR_WHATSAPP = process.env.GATSBY_PASTOR_WHATSAPP ?? "";
