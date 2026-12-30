import * as React from "react";
import type { HeadFC, PageProps } from "gatsby";
import logo from "../images/logo.jpeg";
import scripturesData from "../static/scriptures.json";
import { EDITION_YEAR } from "../config";
import { Scripture } from "../types";
import { pickScriptures } from "../utils";
import { preloadCard } from "../utils/card";
import { loadChoice, saveChoice } from "../utils/storage";
import Layout from "../components/Layout";
import NameInput from "../components/NameInput";
import VerseChoices from "../components/VerseChoices";
import ScriptureDisplay from "../components/ScriptureDisplay";
import Footer from "../components/Footer";
import { Seo } from "../components/Seo";

const scriptures: Scripture[] = scripturesData;
const OPTION_COUNT = 3;

const IndexPage: React.FC<PageProps> = () => {
  const [name, setName] = React.useState("");
  const [chosen, setChosen] = React.useState<Scripture | null>(null);
  const [isChoosing, setIsChoosing] = React.useState(false);

  const options = React.useMemo(
    () => (name ? pickScriptures(scriptures, name, EDITION_YEAR, OPTION_COUNT) : []),
    [name]
  );

  React.useEffect(() => {
    preloadCard();
  }, []);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [name, isChoosing]);

  const handleName = (newName: string) => {
    const newOptions = pickScriptures(scriptures, newName, EDITION_YEAR, OPTION_COUNT);
    const savedVerse = loadChoice(newName);
    const saved = newOptions.find((option) => option.verse === savedVerse) ?? null;
    setName(newName);
    setChosen(saved);
    setIsChoosing(!saved);
  };

  const handleChoose = (scripture: Scripture) => {
    saveChoice(name, scripture.verse);
    setChosen(scripture);
    setIsChoosing(false);
  };

  const handleChangeName = () => {
    setName("");
    setChosen(null);
    setIsChoosing(false);
  };

  return (
    <Layout>
      <header className="flex flex-col items-center gap-2">
        {!(name && chosen && !isChoosing) && (
          <img
            src={logo}
            alt="JKI Puri Marina"
            width={96}
            height={96}
            className="h-24 w-24 rounded-full border-4 border-gold object-cover shadow-lg"
          />
        )}
        <h1 className="text-center font-title text-6xl font-bold leading-none text-gold text-shadow">
          Ayat Emas {EDITION_YEAR}
        </h1>
      </header>

      {!name && <NameInput onNameSubmit={handleName} />}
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
          onChangeVerse={() => setIsChoosing(true)}
          onChangeName={handleChangeName}
        />
      )}

      <Footer />
    </Layout>
  );
};

export default IndexPage;

export const Head: HeadFC = () => <Seo />;
