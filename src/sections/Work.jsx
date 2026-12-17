import { useState } from "react";
import {
  MdExpandLess,
  MdExpandMore,
  MdLocationOn,
  MdWork,
} from "react-icons/md";
import Heading from "../components/Heading";
import Reveal from "../components/Reveal";
import Tooltip from "../components/Tooltip";
import { useTheme } from "../context/ThemeContext";
import { workExperience } from "../data/profile";

const INITIAL_VISIBLE = 3;

const Work = () => {
  const { dark } = useTheme();
  const [expanded, setExpanded] = useState(false);

  const visibleItems = expanded
    ? workExperience
    : workExperience.slice(0, INITIAL_VISIBLE);
  const hiddenCount = workExperience.length - INITIAL_VISIBLE;

  return (
    <section id="work" className="scroll-mt-16">
      <Heading icon={MdWork} title="Work" />

      <div className="flex">
        <div className="w-1 shrink-0 rounded-full bg-neutral-400/30 dark:bg-neutral-600/40 md:ml-4" />
        <div className="-ml-2 flex-1 space-y-2">
          {visibleItems.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 80}
              className="py-4 flex items-start"
            >
              <Tooltip title={item.period} placement="left">
                <span
                  aria-hidden="true"
                  className={`relative mt-2.5 block h-3 w-3 shrink-0 rounded-full shadow-sm ${
                    dark ? "bg-white" : "bg-primary-500"
                  }`}
                />
              </Tooltip>

              <div className="ml-6 sm:ml-8 flex-1">
                <div className="flex items-center min-h-8">
                  <img
                    src={dark ? item.logoDark : item.logoLight}
                    alt={item.logoAlt}
                    className={item.logoClassName}
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="font-semibold text-base text-neutral-900 dark:text-neutral-100">
                    {item.company}
                  </h3>
                  <span className="text-xs text-neutral-500 dark:text-neutral-400">
                    ({item.period})
                  </span>
                </div>

                <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mt-0.5">
                  {item.role}
                </p>

                <div className="mt-1.5 flex items-center text-xs text-neutral-500 dark:text-neutral-400">
                  <MdLocationOn
                    className="mr-1.5 shrink-0 text-sm"
                    aria-hidden="true"
                  />
                  <span className="font-medium">{item.location}</span>
                </div>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 list-disc pl-4">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                )}

                <p className="text-xs mt-2.5 text-neutral-600 dark:text-neutral-400">
                  <strong className="text-neutral-800 dark:text-neutral-200">
                    Specialized in:
                  </strong>{" "}
                  {item.specialization}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {hiddenCount > 0 && (
        <div className="ml-8 md:ml-12 mt-3">
          <button
            type="button"
            onClick={() => setExpanded(prev => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-pointer"
          >
            {expanded ? (
              <>
                <MdExpandLess className="text-base" aria-hidden="true" />
                Show fewer roles
              </>
            ) : (
              <>
                <MdExpandMore className="text-base" aria-hidden="true" />
                Show {hiddenCount} earlier roles
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
};

export default Work;
