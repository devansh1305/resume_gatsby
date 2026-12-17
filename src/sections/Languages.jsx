import { useEffect, useState } from "react";
import { FaLanguage } from "react-icons/fa";
import Heading from "../components/Heading";
import { spokenLanguages } from "../data/profile";

const TYPING_MS = 45;
const DELETING_MS = 25;
const HOLD_MS = 2200;
const PAUSE_MS = 350;

const Languages = () => {
  const [langIndex, setLangIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState("typing");

  const current = spokenLanguages[langIndex];
  const fullText = current.text;

  useEffect(() => {
    let timer;

    if (phase === "typing") {
      if (charCount < fullText.length) {
        timer = setTimeout(() => setCharCount(c => c + 1), TYPING_MS);
      } else {
        timer = setTimeout(() => setPhase("deleting"), HOLD_MS);
      }
    } else if (phase === "deleting") {
      if (charCount > 0) {
        timer = setTimeout(() => setCharCount(c => c - 1), DELETING_MS);
      } else {
        timer = setTimeout(() => {
          setLangIndex(idx => (idx + 1) % spokenLanguages.length);
          setPhase("typing");
        }, PAUSE_MS);
      }
    }

    return () => clearTimeout(timer);
  }, [charCount, fullText.length, phase]);

  const displayedText = fullText.slice(0, charCount);
  const showTranslation =
    current.translation && charCount === fullText.length && phase === "typing";

  return (
    <section id="languages" className="scroll-mt-16">
      <Heading icon={FaLanguage} title="Languages" />

      <div className="min-h-28 sm:min-h-24">
        <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-neutral-900 dark:text-neutral-100 pb-2">
          {displayedText}
          <span className="typing-cursor" aria-hidden="true" />
        </p>
        <p
          className={`italic text-sm sm:text-base text-neutral-600 dark:text-neutral-400 transition-opacity duration-300 ${
            showTranslation ? "opacity-100" : "opacity-0"
          }`}
        >
          {current.translation || "\u00A0"}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-y-2 text-sm">
        {spokenLanguages.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setLangIndex(idx);
              setCharCount(0);
              setPhase("typing");
            }}
            className="inline-flex items-center cursor-pointer focus:outline-none"
          >
            <span
              className={`transition-colors ${
                idx === langIndex
                  ? "font-semibold text-primary-600 dark:text-primary-400"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
              }`}
            >
              {item.language}
            </span>
            {idx < spokenLanguages.length - 1 && (
              <span className="mx-4 opacity-30" aria-hidden="true">
                /
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Languages;
