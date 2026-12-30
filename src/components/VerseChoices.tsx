import * as React from "react";
import { EDITION_YEAR } from "../config";
import { Scripture } from "../types";

interface VerseChoicesProps {
  name: string;
  options: Scripture[];
  chosen: Scripture | null;
  onChoose: (scripture: Scripture) => void;
  onChangeName: () => void;
}

const VerseChoices: React.FC<VerseChoicesProps> = ({
  name,
  options,
  chosen,
  onChoose,
  onChangeName,
}) => {
  return (
    <section className="flex w-full flex-col items-center gap-5">
      <div className="text-center text-shadow">
        <h2 className="break-anywhere text-xl">
          Halo, <b>{name}</b>!
        </h2>
        <p className="mt-1">
          Ini {options.length} ayat untukmu di tahun {EDITION_YEAR}. Pilih satu sebagai ayat emasmu.
        </p>
      </div>

      <ul className="flex w-full flex-col gap-4">
        {options.map((scripture) => {
          const isChosen = scripture.verse === chosen?.verse;
          return (
            <li key={scripture.verse}>
              <button
                type="button"
                className={`verse-option ${isChosen ? "verse-option-chosen" : ""}`}
                onClick={() => onChoose(scripture)}
              >
                <span className="block text-lg font-semibold text-gold">{scripture.verse}</span>
                <span className="mt-1 block leading-relaxed">{scripture.text}</span>
                <span className="mt-3 block text-sm font-semibold text-gold">
                  {isChosen ? "Pilihanmu sekarang" : "Pilih ayat ini"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <button type="button" className="button-link" onClick={onChangeName}>
        Ganti nama
      </button>
    </section>
  );
};

export default VerseChoices;
