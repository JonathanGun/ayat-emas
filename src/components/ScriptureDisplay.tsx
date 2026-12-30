import * as React from "react";
import { EDITION_YEAR, PASTOR_NAME, PASTOR_WHATSAPP } from "../config";
import { Scripture } from "../types";
import { renderCard } from "../utils/card";
import { cardFileName, pastorChatUrl, shareMessage } from "../utils/share";
import CardPicture from "./CardPicture";
import { WhatsAppIcon } from "./Icons";

interface ScriptureDisplayProps {
  name: string;
  scripture: Scripture;
  /** False when someone opened another person's link. */
  isOwn: boolean;
  onChangeVerse: () => void;
  onChangeName: () => void;
  onOpenPrayers: () => void;
}

const ScriptureDisplay: React.FC<ScriptureDisplayProps> = ({
  name,
  scripture,
  isOwn,
  onChangeVerse,
  onChangeName,
  onOpenPrayers,
}) => {
  const draw = React.useCallback(() => renderCard(name, scripture), [name, scripture]);

  return (
    <section className="flex w-full flex-col items-center gap-4">
      <h2 className="break-anywhere text-center text-lg text-shadow">
        {isOwn ? (
          <>
            <b>{name}</b>, ini ayat emasmu tahun {EDITION_YEAR}
          </>
        ) : (
          <>
            Ayat emas <b>{name}</b> tahun {EDITION_YEAR}
          </>
        )}
      </h2>

      <CardPicture
        draw={draw}
        fileName={cardFileName("ayat-emas", name)}
        alt={`Ayat Emas ${EDITION_YEAR} untuk ${name}. ${scripture.verse}: ${scripture.text}`}
        shareText={shareMessage(name, scripture, isOwn)}
      >
        <p className="text-xl font-semibold text-gold">{scripture.verse}</p>
        <p className="leading-relaxed">{scripture.text}</p>
      </CardPicture>

      {isOwn && PASTOR_WHATSAPP && (
        <div className="flex w-full max-w-sm flex-col items-center gap-2 text-center">
          <a
            href={pastorChatUrl(name, scripture)}
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary w-full"
          >
            <WhatsAppIcon />
            Chat {PASTOR_NAME}
          </a>
          <p className="text-sm text-shadow">Untuk bantuan doa dan penjelasan ayat</p>
        </div>
      )}

      {isOwn ? (
        <div className="flex flex-wrap justify-center gap-x-6">
          <button type="button" className="button-link" onClick={onChangeVerse}>
            Pilih ayat lain
          </button>
          <button type="button" className="button-link" onClick={onOpenPrayers}>
            Pokok doa
          </button>
          <button type="button" className="button-link" onClick={onChangeName}>
            Ganti nama
          </button>
        </div>
      ) : (
        <button type="button" className="button-secondary w-full max-w-sm" onClick={onChangeName}>
          Ambil ayat emasku sendiri
        </button>
      )}
    </section>
  );
};

export default ScriptureDisplay;
