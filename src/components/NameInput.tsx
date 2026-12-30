import * as React from "react";
import { EDITION_YEAR } from "../config";
import { cleanName, MAX_NAME_LENGTH } from "../utils/link";

interface NameInputProps {
  onOpenVerse: (name: string) => void;
  onOpenPrayers: (name: string) => void;
}

const NameInput: React.FC<NameInputProps> = ({ onOpenVerse, onOpenPrayers }) => {
  const [inputValue, setInputValue] = React.useState("");

  const name = cleanName(inputValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name) onOpenVerse(name);
  };

  return (
    <form className="flex w-full max-w-xs flex-col items-center gap-4" onSubmit={handleSubmit}>
      <label htmlFor="name" className="text-center text-shadow">
        Tulis namamu untuk tahun {EDITION_YEAR}, lalu pilih
      </label>
      {/* text-base (16px) stops iPhones from zooming in on the field. */}
      <input
        id="name"
        className="w-full rounded-xl p-3 text-center text-base text-black"
        type="text"
        placeholder="Nama"
        autoComplete="name"
        enterKeyHint="go"
        maxLength={MAX_NAME_LENGTH}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        type="submit"
        className="button-primary w-full disabled:opacity-60"
        disabled={!name}
      >
        Ambil Ayat Emas
      </button>
      <button
        type="button"
        className="button-secondary w-full"
        disabled={!name}
        onClick={() => onOpenPrayers(name)}
      >
        Tulis 3 Pokok Doa
      </button>
    </form>
  );
};

export default NameInput;
