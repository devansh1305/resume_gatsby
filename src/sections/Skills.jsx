import { GoTools } from "react-icons/go";
import Heading from "../components/Heading";
import Reveal from "../components/Reveal";
import { skills } from "../data/profile";

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-16">
      <Heading icon={GoTools} title="Skills" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <Reveal key={skill.id} delay={index * 60}>
              <div className="h-full rounded-lg border border-neutral-200/80 dark:border-neutral-800 hover:border-primary-500/60 dark:hover:border-primary-500/60 bg-neutral-50/50 dark:bg-neutral-900/40 px-5 py-4 transition-colors duration-200">
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary-500/10 text-primary-600 dark:text-primary-400">
                    <Icon className="text-base" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 leading-snug">
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {skill.tech}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
