import * as React from "react";
import { EDITION_YEAR, PASTOR_NAME, PASTOR_WHATSAPP } from "../config";
import { Scripture } from "../types";
import { renderCard } from "../utils/card";
import {
  canShareFile,
  cardFile,
  downloadCard,
  isAppleMobile,
  pastorChatUrl,
  shareCard,
  shareLink,
  shareMessage,
} from "../utils/share";
import { ChatIcon, SaveIcon, ShareIcon } from "./Icons";

interface ScriptureDisplayProps {
  name: string;
  scripture: Scripture;
  /** False when someone opened another person's link. */
  isOwn: boolean;
  onChangeVerse: () => void;
  onChangeName: () => void;
}

type Card = { image: string; file: File; canShare: boolean };

const ScriptureDisplay: React.FC<ScriptureDisplayProps> = ({
  name,
  scripture,
  isOwn,
  onChangeVerse,
  onChangeName,
}) => {
  const [card, setCard] = React.useState<Card | null>(null);
  const [failed, setFailed] = React.useState(false);
  const [message, setMessage] = React.useState("");

  // The picture is made as soon as the verse is chosen, so it is ready before
  // anyone taps a button.
  React.useEffect(() => {
    let active = true;
    setCard(null);
    setFailed(false);
    setMessage("");

    renderCard(name, scripture)
      .then((image) => {
        if (!active) return;
        const file = cardFile(image, name);
        setCard({ image, file, canShare: canShareFile(file) });
      })
      .catch((err) => {
        console.error("Failed to draw the card", err);
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, [name, scripture]);

  const download = (file: File) => {
    downloadCard(file);
    setMessage("Gambar sedang diunduh. Kalau tidak muncul, tekan lama gambarnya untuk menyimpan.");
  };

  const share = async (file: File, text?: string) => {
    setMessage("");
    const result = await shareCard(file, text);
    if (result === "failed") download(file);
  };

  const handleSave = () => {
    if (!card) return;
    if (isAppleMobile() && card.canShare) share(card.file);
    else download(card.file);
  };

  const handleShare = () => {
    const text = shareMessage(name, scripture, isOwn);
    if (card?.canShare) share(card.file, text);
    else shareLink(text);
  };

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

      {card ? (
        <img
          src={card.image}
          alt={`Ayat Emas ${EDITION_YEAR} untuk ${name}. ${scripture.verse}: ${scripture.text}`}
          width={1080}
          height={1920}
          className="card-size rounded-2xl shadow-2xl"
        />
      ) : (
        <div className="card-size flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-gold bg-[#0e0a20]/70 p-6 text-center">
          <p className="text-xl font-semibold text-gold">{scripture.verse}</p>
          <p className="leading-relaxed">{scripture.text}</p>
          <p className="text-sm opacity-80" role="status">
            {failed
              ? "Gambar tidak bisa dibuat di browser ini. Kamu bisa screenshot halaman ini."
              : "Menyiapkan gambar..."}
          </p>
        </div>
      )}

      {!failed && (
        <div className="sticky bottom-3 z-10 flex w-full max-w-sm gap-3">
          <button type="button" className="button-primary flex-1" disabled={!card} onClick={handleSave}>
            <SaveIcon />
            Simpan
          </button>
          <button
            type="button"
            className="button-secondary flex-1"
            disabled={!card}
            onClick={handleShare}
          >
            <ShareIcon />
            Bagikan
          </button>
        </div>
      )}

      <p className="max-w-sm text-center text-sm text-shadow" role="status">
        {message || (card ? "Kamu juga bisa tekan lama gambarnya untuk menyimpan." : "")}
      </p>

      {isOwn && PASTOR_WHATSAPP && (
        <div className="flex w-full max-w-sm flex-col items-center gap-2 text-center">
          <a
            href={pastorChatUrl(name, scripture)}
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary w-full"
          >
            <ChatIcon />
            Bantuan Doa dan Penjelasan Ayat
          </a>
          <p className="text-sm text-shadow">Lewat WhatsApp dengan {PASTOR_NAME}</p>
        </div>
      )}

      {isOwn ? (
        <div className="flex flex-wrap justify-center gap-x-6">
          <button type="button" className="button-link" onClick={onChangeVerse}>
            Pilih ayat lain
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
