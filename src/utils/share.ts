import {
  EDITION_YEAR,
  PASTOR_NAME,
  PASTOR_WHATSAPP,
  SITE_TITLE,
} from "../config";
import { Scripture } from "../types";
import { verseUrl } from "./link";

export type ShareResult = "shared" | "cancelled" | "failed";

export function dataUrlToFile(dataUrl: string, fileName: string): File {
  const [header, body] = dataUrl.split(",");
  const type = header.slice("data:".length, header.indexOf(";"));
  const binary = atob(body);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new File([bytes], fileName, { type });
}

export function cardFileName(kind: "ayat-emas" | "pokok-doa", name: string): string {
  const safeName = name
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
  return `${kind}-${EDITION_YEAR}-${safeName || "saya"}.jpg`;
}

export function canShareFile(file: File): boolean {
  return typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });
}

export function shareMessage(name: string, scripture: Scripture, isOwn: boolean): string {
  const whose = isOwn ? "ayat emasku" : `ayat emas ${name}`;
  return `Ini ${whose} tahun ${EDITION_YEAR}, yuk cek ayat emasmu juga!\n${verseUrl(name, scripture)}`;
}

/** For browsers that can't share pictures: shares the link, or opens WhatsApp. */
export async function shareLink(message: string): Promise<ShareResult> {
  if (typeof navigator.share !== "function") {
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    return "shared";
  }
  return shareData({ title: SITE_TITLE, text: message });
}

/** Opens a chat with the pastor. People can still edit the text before sending. */
export function pastorChatUrl(name: string, scripture: Scripture): string {
  const text = `Shalom ${PASTOR_NAME}, saya ${name}. Ayat emas saya tahun ${EDITION_YEAR} adalah ${scripture.verse}.\n${verseUrl(name, scripture)}\n\nSaya ingin minta didoakan / penjelasan tentang ayat ini.`;
  return `https://wa.me/${PASTOR_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

/** iPhone and iPad save pictures to Photos only through the share sheet. */
export function isAppleMobile(): boolean {
  return (
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

// Safari only allows sharing right after a tap, so the file has to be ready
// before the tap. Don't await anything before navigator.share here.
export function shareCard(file: File, message?: string): Promise<ShareResult> {
  return shareData(
    message ? { files: [file], title: SITE_TITLE, text: message } : { files: [file] }
  );
}

async function shareData(data: ShareData): Promise<ShareResult> {
  try {
    await navigator.share(data);
    return "shared";
  } catch (err) {
    return (err as Error | null)?.name === "AbortError" ? "cancelled" : "failed";
  }
}

export function downloadCard(file: File): void {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
