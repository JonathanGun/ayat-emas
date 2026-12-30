import * as React from "react";
import { EDITION_YEAR, PRAYER_INTRO, PRAYER_VERSE } from "../config";
import { renderPrayerCard } from "../utils/card";
import { cardFileName } from "../utils/share";
import { loadPrayers, savePrayers } from "../utils/storage";
import CardPicture from "./CardPicture";

interface PrayerPageProps {
  name: string;
  onOpenVerse: () => void;
  onChangeName: () => void;
}

const PRAYER_COUNT = 3;
const MAX_LENGTH = 150;
const COUNTER_FROM = 120;

function cleanPrayers(prayers: string[]): string[] {
  return prayers.map((prayer) => prayer.trim().replace(/\s+/g, " ")).filter(Boolean);
}

function startingPrayers(name: string): string[] {
  const saved = loadPrayers(name);
  return Array.from({ length: PRAYER_COUNT }, (_, i) => (saved[i] ?? "").slice(0, MAX_LENGTH));
}

const PrayerPage: React.FC<PrayerPageProps> = ({ name, onOpenVerse, onChangeName }) => {
  const [prayers, setPrayers] = React.useState(() => startingPrayers(name));
  const [isEditing, setIsEditing] = React.useState(
    () => cleanPrayers(prayers).length < PRAYER_COUNT
  );
  const [isSaved, setIsSaved] = React.useState(true);

  const filled = React.useMemo(() => cleanPrayers(prayers), [prayers]);
  const draw = React.useCallback(() => renderPrayerCard(name, filled), [name, filled]);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [isEditing]);

  const handleChange = (index: number, value: string) => {
    const next = prayers.map((prayer, i) => (i === index ? value : prayer));
    setPrayers(next);
    setIsSaved(savePrayers(name, next));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filled.length) setIsEditing(false);
  };

  const savedNote = isSaved
    ? "Pokok doamu hanya disimpan di HP ini."
    : "Browser ini tidak bisa mengingat tulisanmu. Simpan gambarnya supaya tidak hilang.";

  if (!isEditing) {
    return (
      <section className="flex w-full flex-col items-center gap-4">
        <h1 className="sr-only">Pokok doa {EDITION_YEAR}</h1>
        <CardPicture
          draw={draw}
          fileName={cardFileName("pokok-doa", name)}
          alt={`Pokok doa ${EDITION_YEAR} ${name}. ${PRAYER_INTRO.join(" ")} ${filled.join(" ")}`}
        >
          <p>{PRAYER_INTRO.join(". ")}</p>
          {filled.map((prayer, i) => (
            <p key={i} className="break-anywhere w-full rounded-xl border border-gold p-3">
              {prayer}
            </p>
          ))}
        </CardPicture>
        <p className="max-w-sm text-center text-sm text-shadow">{savedNote}</p>
        <div className="flex flex-wrap justify-center gap-x-6">
          <button type="button" className="button-link" onClick={() => setIsEditing(true)}>
            Ubah pokok doa
          </button>
          <button type="button" className="button-link" onClick={onOpenVerse}>
            Ayat emas
          </button>
        </div>
      </section>
    );
  }

  return (
    <form className="flex w-full max-w-sm flex-col items-center gap-4" onSubmit={handleSubmit}>
      <h1 className="font-title text-8xl font-bold leading-none text-gold text-shadow">
        <span className="sr-only">Pokok doa </span>
        {EDITION_YEAR}
      </h1>
      <div className="text-center text-shadow">
        <p className="text-lg font-semibold">{PRAYER_INTRO[0]}</p>
        <p>{PRAYER_INTRO[1]}</p>
      </div>

      {prayers.map((prayer, i) => (
        <div key={i} className="w-full">
          {/* text-base (16px) stops iPhones from zooming in on the field. */}
          <textarea
            className="block w-full resize-none rounded-xl p-3 text-base text-black"
            rows={3}
            aria-label={`Pokok doa ${i + 1}`}
            placeholder={`Tulis pokok doa ${i + 1}`}
            maxLength={MAX_LENGTH}
            value={prayer}
            onChange={(e) => handleChange(i, e.target.value)}
          />
          {prayer.length >= COUNTER_FROM && (
            <p className="mt-1 text-right text-sm text-shadow">
              {prayer.length}/{MAX_LENGTH}
            </p>
          )}
        </div>
      ))}

      <div className="text-center text-sm text-shadow">
        <p className="font-semibold">{PRAYER_VERSE.verse}</p>
        <p>{PRAYER_VERSE.text}</p>
      </div>

      <button type="submit" className="button-primary w-full" disabled={!filled.length}>
        Selesai
      </button>
      <p className="text-center text-sm text-shadow" role="status">
        {isSaved ? "Tersimpan otomatis, hanya di HP ini." : savedNote}
      </p>
      <div className="flex flex-wrap justify-center gap-x-6">
        <button type="button" className="button-link" onClick={onOpenVerse}>
          Ayat emas
        </button>
        <button type="button" className="button-link" onClick={onChangeName}>
          Ganti nama
        </button>
      </div>
    </form>
  );
};

export default PrayerPage;
