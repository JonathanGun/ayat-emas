import * as React from "react";
import {
  canShareFile,
  dataUrlToFile,
  downloadCard,
  isAppleMobile,
  shareCard,
  shareLink,
} from "../utils/share";
import { SaveIcon, ShareIcon } from "./Icons";

interface CardPictureProps {
  /** Draws the picture. Wrap it in useCallback: a new function draws it again. */
  draw: () => Promise<string>;
  fileName: string;
  alt: string;
  /** Shows the "Bagikan" button, which sends this text with the picture. */
  shareText?: string;
  /** The same content as text, shown until the picture is ready. */
  children: React.ReactNode;
}

type Card = { image: string; file: File; canShare: boolean };

const CardPicture: React.FC<CardPictureProps> = ({ draw, fileName, alt, shareText, children }) => {
  const [card, setCard] = React.useState<Card | null>(null);
  const [failed, setFailed] = React.useState(false);
  const [message, setMessage] = React.useState("");

  // The picture is made right away, so it is ready before anyone taps a button.
  React.useEffect(() => {
    let active = true;
    setCard(null);
    setFailed(false);
    setMessage("");

    draw()
      .then((image) => {
        if (!active) return;
        const file = dataUrlToFile(image, fileName);
        setCard({ image, file, canShare: canShareFile(file) });
      })
      .catch((err) => {
        console.error("Failed to draw the card", err);
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, [draw, fileName]);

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

  const handleShare = (text: string) => {
    if (card?.canShare) share(card.file, text);
    else shareLink(text);
  };

  return (
    <>
      {card ? (
        <img
          src={card.image}
          alt={alt}
          width={1080}
          height={1920}
          className="card-size rounded-2xl shadow-2xl"
        />
      ) : (
        <div className="card-size flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-gold bg-[#0e0a20]/70 p-6 text-center">
          {children}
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
            {shareText ? "Simpan" : "Simpan Gambar"}
          </button>
          {shareText && (
            <button
              type="button"
              className="button-secondary flex-1"
              disabled={!card}
              onClick={() => handleShare(shareText)}
            >
              <ShareIcon />
              Bagikan
            </button>
          )}
        </div>
      )}

      <p className="max-w-sm text-center text-sm text-shadow" role="status">
        {message || (card ? "Kamu juga bisa tekan lama gambarnya untuk menyimpan." : "")}
      </p>
    </>
  );
};

export default CardPicture;
