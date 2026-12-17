import { MdLocationOn, MdSchool } from "react-icons/md";
import Heading from "../components/Heading";
import Reveal from "../components/Reveal";
import Tooltip from "../components/Tooltip";
import { useTheme } from "../context/ThemeContext";
import { certifications, education } from "../data/profile";

const Education = () => {
  const { dark } = useTheme();

  return (
    <section id="education" className="scroll-mt-16">
      <Heading icon={MdSchool} title="Education" />

      <div className="flex">
        <div className="w-1 shrink-0 rounded-full bg-neutral-400/30 dark:bg-neutral-600/40 md:ml-4" />
        <div className="-ml-2 flex-1 space-y-2">
          {education.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 100}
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
                <div className="flex items-center min-h-9">
                  <img
                    src={item.logo}
                    alt={item.logoAlt}
                    className={item.logoClassName}
                  />
                </div>
                <h3 className="mt-3 font-semibold text-base text-neutral-900 dark:text-neutral-100">
                  {item.school}
                </h3>
                <p className="text-sm text-neutral-700 dark:text-neutral-300 mt-0.5">
                  {item.degree}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
                  <span>({item.period})</span>
                  {item.location && (
                    <span className="inline-flex items-center">
                      <MdLocationOn
                        className="mr-1 text-sm"
                        aria-hidden="true"
                      />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {certifications.length > 0 && (
        <div className="mt-10 md:ml-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3">
            Certifications
          </h3>
          <div className="space-y-3">
            {certifications.map(cert => {
              const Icon = cert.icon;
              return (
                <div
                  key={cert.id}
                  className="flex items-center gap-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 px-4 py-3"
                >
                  <Icon
                    className="text-lg text-primary-500 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {cert.title}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
