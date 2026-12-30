import * as React from "react";
import type { HeadFC, PageProps } from "gatsby";
import logo from "../images/logo.jpeg";
import scripturesData from "../static/scriptures.json";
import { EDITION_YEAR } from "../config";
import { Scripture } from "../types";
import { pickScriptures } from "../utils";
import { preloadCard } from "../utils/card";
import { readVerseLink, showInAddressBar, verseQuery } from "../utils/link";
import { loadChoice, saveChoice } from "../utils/storage";
import Layout from "../components/Layout";
import PrayerPage from "../components/PrayerPage";
import NameInput from "../components/NameInput";
import VerseChoices from "../components/VerseChoices";
import ScriptureDisplay from "../components/ScriptureDisplay";
import Footer from "../components/Footer";
import { Seo } from "../components/Seo";

const scriptures: Scripture[] = scripturesData;
const OPTION_COUNT = 3;

function findSavedVerse(name: string): Scripture | null {
  const verse = loadChoice(name);
  return scriptures.find((scripture) => scripture.verse === verse) ?? null;
}

/** Adding verses can change someone's three, but never removes the one they chose. */
function getOptions(name: string, saved: Scripture | null): Scripture[] {
  const options = pickScriptures(scriptures, name, EDITION_YEAR, OPTION_COUNT);
  if (!saved || options.includes(saved)) return options;
  return [saved, ...options.slice(0, OPTION_COUNT - 1)];
}

const IndexPage: React.FC<PageProps> = () => {
  const [name, setName] = React.useState("");
  const [chosen, setChosen] = React.useState<Scripture | null>(null);
  const [isChoosing, setIsChoosing] = React.useState(false);
  const [isOwn, setIsOwn] = React.useState(true);
  const [isPraying, setIsPraying] = React.useState(false);

  // Set once per name, so choosing another verse doesn't reshuffle the three.
  const [options, setOptions] = React.useState<Scripture[]>([]);

  React.useEffect(() => {
    preloadCard();

    const linked = readVerseLink(window.location.search, scriptures);
    if (!linked) return;
    // The phone that chose this verse gets its own page back. Everyone else
    // sees it as that person's verse, and nothing is saved on their phone.
    const isOwnLink = loadChoice(linked.name) === linked.scripture.verse;
    setName(linked.name);
    setOptions(getOptions(linked.name, isOwnLink ? linked.scripture : null));
    setChosen(linked.scripture);
    setIsOwn(isOwnLink);
  }, []);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [name, isChoosing, isPraying]);

  const handleOpenVerse = (newName: string) => {
    const saved = findSavedVerse(newName);
    setName(newName);
    setIsOwn(true);
    setOptions(getOptions(newName, saved));
    if (saved) showInAddressBar(verseQuery(newName, saved));
    setChosen(saved);
    setIsChoosing(!saved);
    setIsPraying(false);
  };

  // Prayers never go into the address bar, so a copied link can't show them.
  const handleOpenPrayers = (newName: string) => {
    showInAddressBar("");
    setName(newName);
    setIsPraying(true);
  };

  const handleChoose = (scripture: Scripture) => {
    saveChoice(name, scripture.verse);
    showInAddressBar(verseQuery(name, scripture));
    setChosen(scripture);
    setIsChoosing(false);
  };

  const handleChangeName = () => {
    showInAddressBar("");
    setIsOwn(true);
    setName("");
    setChosen(null);
    setIsChoosing(false);
    setIsPraying(false);
  };

  if (name && isPraying) {
    return (
      <Layout>
        <PrayerPage
          name={name}
          onOpenVerse={() => handleOpenVerse(name)}
          onChangeName={handleChangeName}
        />
        <Footer />
      </Layout>
    );
  }

  return (
    <Layout>
      <header className="flex flex-col items-center gap-2">
        {!(name && chosen && !isChoosing) && (
          <img
            src={logo}
            alt="JKI Puri Marina"
            width={96}
            height={96}
            className={`h-24 w-24 rounded-full border-4 border-gold object-cover shadow-lg ${
              name ? "" : "mb-14"
            }`}
          />
        )}
        <h1 className="text-center font-title text-6xl font-bold leading-none text-gold text-shadow">
          {name ? (
            `Ayat Emas ${EDITION_YEAR}`
          ) : (
            <>
              Welcome,
              <br />
              God’s Beloved
            </>
          )}
        </h1>
      </header>

      {!name && <NameInput onOpenVerse={handleOpenVerse} onOpenPrayers={handleOpenPrayers} />}
      {name && (isChoosing || !chosen) && (
        <VerseChoices
          name={name}
          options={options}
          chosen={chosen}
          onChoose={handleChoose}
          onChangeName={handleChangeName}
        />
      )}
      {name && chosen && !isChoosing && (
        <ScriptureDisplay
          name={name}
          scripture={chosen}
          isOwn={isOwn}
          onChangeVerse={() => setIsChoosing(true)}
          onChangeName={handleChangeName}
          onOpenPrayers={() => handleOpenPrayers(name)}
        />
      )}

      <Footer />
      {/* Balances the space under the logo, so only the logo sits higher. */}
      {!name && <div className="h-8" aria-hidden="true" />}
    </Layout>
  );
};

export default IndexPage;

export const Head: HeadFC = () => <Seo />;
