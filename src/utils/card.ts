import background from "../images/background_2027.jpg";
import logo from "../images/logo.jpeg";
import { EDITION_YEAR, PRAYER_INTRO, PRAYER_VERSE, SITE_NAME } from "../config";
import { Scripture } from "../types";

// The saved picture is drawn here at one fixed size, so it looks the same from
// every phone, tablet or laptop. 9:16 fills a WhatsApp or Instagram story.
export const CARD_WIDTH = 1080;
export const CARD_HEIGHT = 1920;

const CENTER = CARD_WIDTH / 2;
const GOLD = "#ffe3a3";
const CREAM = "#fff8e7";
const TITLE_FONT = '"Tangerine", cursive';
const TEXT_FONT = '"Lora", Georgia, serif';

const PANEL = { x: 90, y: 640, width: 900, height: 800, padding: 70 };
const PRAYERS = { x: 90, y: 650, width: 900, height: 730, gap: 28, maxBoxHeight: 300, padding: 45 };

type Context = CanvasRenderingContext2D;

export type CardAssets = {
  background: CanvasImageSource | null;
  logo: CanvasImageSource | null;
};

export function wrapText(ctx: Context, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";

  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }

  lines.push(line);
  return lines;
}

function fitVerse(ctx: Context, text: string, maxWidth: number, maxHeight: number) {
  let size = 62;

  while (true) {
    ctx.font = `400 ${size}px ${TEXT_FONT}`;
    const lines = wrapText(ctx, text, maxWidth);
    const lineHeight = Math.round(size * 1.42);
    if (lines.length * lineHeight <= maxHeight || size <= 30) {
      return { lines, lineHeight };
    }
    size -= 2;
  }
}

/** Shrinks text to fit one line. If it is still too long, it uses more lines. */
function drawFittedText(
  ctx: Context,
  text: string,
  y: number,
  size: number,
  minSize: number,
  maxWidth: number
) {
  const setSize = (value: number) => {
    ctx.font = `600 ${value}px ${TEXT_FONT}`;
  };

  setSize(size);
  while (size > minSize && ctx.measureText(text).width > maxWidth) {
    size -= 2;
    setSize(size);
  }

  let lines = wrapText(ctx, text, maxWidth);
  // One very long word can't be wrapped, so it has to shrink further.
  while (size > 14 && lines.some((line) => ctx.measureText(line).width > maxWidth)) {
    size -= 2;
    setSize(size);
    lines = wrapText(ctx, text, maxWidth);
  }

  const lineHeight = size * 1.25;
  const top = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, i) => ctx.fillText(line, CENTER, top + i * lineHeight));
}

function drawBackground(ctx: Context, image: CanvasImageSource | null) {
  if (image) {
    ctx.drawImage(image, 0, 0, CARD_WIDTH, CARD_HEIGHT);
  } else {
    const sky = ctx.createLinearGradient(0, 0, 0, CARD_HEIGHT);
    sky.addColorStop(0, "#10163a");
    sky.addColorStop(0.65, "#9a5560");
    sky.addColorStop(1, "#14112a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
  }

  ctx.fillStyle = "rgba(10, 8, 28, 0.22)";
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
}

function drawLogo(ctx: Context, image: CanvasImageSource | null, x: number, y: number, radius: number) {
  if (!image) return;

  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(image, x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = GOLD;
  ctx.stroke();
}

function roundedRect(ctx: Context, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Splits words that are wider than the box, such as "aaaa..." or a long link. */
function breakLongWords(ctx: Context, text: string, maxWidth: number): string {
  return text
    .split(" ")
    .map((word) => {
      let result = "";
      let line = "";
      for (const letter of Array.from(word)) {
        if (line && ctx.measureText(line + letter).width > maxWidth) {
          result += `${line} `;
          line = "";
        }
        line += letter;
      }
      return result + line;
    })
    .join(" ");
}

/** One box per prayer, all with the same text size. */
function drawPrayers(ctx: Context, prayers: string[]) {
  const count = Math.max(prayers.length, 1);
  const gaps = PRAYERS.gap * (count - 1);
  const height = Math.min(PRAYERS.maxBoxHeight, (PRAYERS.height - gaps) / count);
  const top = PRAYERS.y + (PRAYERS.height - height * count - gaps) / 2;
  const maxWidth = PRAYERS.width - PRAYERS.padding * 2;

  let size = 50;
  let lineHeight = 0;
  let boxes: string[][] = [];
  do {
    size -= 2;
    lineHeight = Math.round(size * 1.38);
    ctx.font = `400 ${size}px ${TEXT_FONT}`;
    boxes = prayers.map((prayer) => wrapText(ctx, breakLongWords(ctx, prayer, maxWidth), maxWidth));
  } while (size > 22 && boxes.some((lines) => lines.length * lineHeight > height - 30));

  boxes.forEach((lines, i) => {
    const y = top + i * (height + PRAYERS.gap);
    roundedRect(ctx, PRAYERS.x, y, PRAYERS.width, height, 32);
    ctx.fillStyle = "rgba(14, 10, 32, 0.66)";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = GOLD;
    ctx.stroke();

    ctx.fillStyle = CREAM;
    const firstLine = y + height / 2 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, j) => ctx.fillText(line, CENTER, firstLine + j * lineHeight));
  });
}

export function drawPrayerCard(ctx: Context, assets: CardAssets, name: string, prayers: string[]) {
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  drawBackground(ctx, assets.background);

  ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
  ctx.shadowBlur = 18;
  ctx.fillStyle = GOLD;
  ctx.font = `700 300px ${TITLE_FONT}`;
  ctx.fillText(String(EDITION_YEAR), CENTER, 215);
  drawFittedText(ctx, name, 400, 46, 34, 900);
  ctx.fillStyle = CREAM;
  drawFittedText(ctx, PRAYER_INTRO[0], 495, 54, 34, 900);
  ctx.font = `400 46px ${TEXT_FONT}`;
  ctx.fillText(PRAYER_INTRO[1], CENTER, 575);
  ctx.shadowBlur = 0;

  drawPrayers(ctx, prayers);

  ctx.shadowBlur = 18;
  ctx.fillStyle = GOLD;
  ctx.font = `600 42px ${TEXT_FONT}`;
  ctx.fillText(PRAYER_VERSE.verse, CENTER, 1470);
  ctx.fillStyle = CREAM;
  ctx.font = `400 38px ${TEXT_FONT}`;
  wrapText(ctx, PRAYER_VERSE.text, 860).forEach((line, i) => {
    ctx.fillText(line, CENTER, 1532 + i * 54);
  });

  ctx.font = `600 36px ${TEXT_FONT}`;
  ctx.fillText(`JKI Puri Marina | ${EDITION_YEAR}`, CENTER - 40, 1780);
  ctx.shadowBlur = 0;
  drawLogo(ctx, assets.logo, 770, 1780, 44);
}

function drawPanel(ctx: Context) {
  roundedRect(ctx, PANEL.x, PANEL.y, PANEL.width, PANEL.height, 36);
  ctx.fillStyle = "rgba(14, 10, 32, 0.62)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = GOLD;
  ctx.stroke();

  roundedRect(ctx, PANEL.x + 14, PANEL.y + 14, PANEL.width - 28, PANEL.height - 28, 26);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(255, 227, 163, 0.45)";
  ctx.stroke();
}

function drawVerse(ctx: Context, scripture: Scripture) {
  const maxWidth = PANEL.width - PANEL.padding * 2;
  const referenceHeight = 110;
  const maxHeight = PANEL.height - PANEL.padding * 2 - referenceHeight;
  const { lines, lineHeight } = fitVerse(ctx, scripture.text, maxWidth, maxHeight);

  const verseFont = ctx.font;
  const blockHeight = referenceHeight + lines.length * lineHeight;
  const top = PANEL.y + (PANEL.height - blockHeight) / 2;

  ctx.fillStyle = GOLD;
  drawFittedText(ctx, scripture.verse, top + 35, 58, 40, maxWidth);

  ctx.fillStyle = CREAM;
  ctx.font = verseFont;
  lines.forEach((line, i) => {
    ctx.fillText(line, CENTER, top + referenceHeight + (i + 0.5) * lineHeight);
  });
}

export function drawCard(ctx: Context, assets: CardAssets, name: string, scripture: Scripture) {
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  drawBackground(ctx, assets.background);
  drawLogo(ctx, assets.logo, CENTER, 245, 92);

  ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
  ctx.shadowBlur = 18;
  ctx.fillStyle = GOLD;
  ctx.font = `700 150px ${TITLE_FONT}`;
  ctx.fillText(`Ayat Emas ${EDITION_YEAR}`, CENTER, 440);
  ctx.fillStyle = CREAM;
  drawFittedText(ctx, `untuk ${name}`, 557, 50, 34, 900);
  ctx.shadowBlur = 0;

  drawPanel(ctx);
  drawVerse(ctx, scripture);

  ctx.shadowBlur = 18;
  ctx.fillStyle = GOLD;
  ctx.font = `700 78px ${TITLE_FONT}`;
  ctx.fillText("Merry Christmas & Happy New Year", CENTER, 1540);
  ctx.fillStyle = CREAM;
  ctx.font = `600 34px ${TEXT_FONT}`;
  ctx.fillText(SITE_NAME, CENTER, 1640);
  ctx.font = `400 32px ${TEXT_FONT}`;
  ctx.fillText("@jkipurimarina", CENTER, 1692);
  ctx.shadowBlur = 0;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    // On a stuck connection the card is still drawn, just without this image.
    setTimeout(() => resolve(null), 15000);
    image.src = src;
  });
}

async function loadFonts(): Promise<void> {
  if (!document.fonts) return;

  const fonts = Promise.all([
    document.fonts.load(`700 100px ${TITLE_FONT}`, "Ayat Emas"),
    document.fonts.load(`400 50px ${TEXT_FONT}`, "Ayat Emas"),
    document.fonts.load(`600 50px ${TEXT_FONT}`, "Ayat Emas"),
  ]).catch(() => undefined);
  const timeout = new Promise((resolve) => setTimeout(resolve, 5000));

  // A slow font must not block the card. The backup fonts still fit.
  await Promise.race([fonts, timeout]);
}

let assetsPromise: Promise<CardAssets> | null = null;

/** Loads the images and fonts once. Call it early so the card is ready sooner. */
export function preloadCard(): Promise<CardAssets> {
  if (!assetsPromise) {
    assetsPromise = Promise.all([loadImage(background), loadImage(logo), loadFonts()]).then(
      ([backgroundImage, logoImage]) => {
        // Try again next time if the connection dropped an image.
        if (!backgroundImage || !logoImage) assetsPromise = null;
        return { background: backgroundImage, logo: logoImage };
      }
    );
  }
  return assetsPromise;
}

/** Returns the finished picture as a JPEG data URL. */
async function renderPicture(draw: (ctx: Context, assets: CardAssets) => void): Promise<string> {
  const assets = await preloadCard();
  const canvas = document.createElement("canvas");
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");

  draw(ctx, assets);

  const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
  if (!dataUrl.startsWith("data:image/jpeg")) throw new Error("Could not encode the card");
  return dataUrl;
}

export function renderCard(name: string, scripture: Scripture): Promise<string> {
  return renderPicture((ctx, assets) => drawCard(ctx, assets, name, scripture));
}

export function renderPrayerCard(name: string, prayers: string[]): Promise<string> {
  return renderPicture((ctx, assets) => drawPrayerCard(ctx, assets, name, prayers));
}
