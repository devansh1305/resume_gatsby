import { MdPerson } from "react-icons/md";
import Heading from "../components/Heading";
import Reveal from "../components/Reveal";
import { aboutMeParagraphs, profile } from "../data/profile";
import selfieBoyGif from "../images/about-me/selfie-boy.gif";

const AboutMe = () => {
  return (
    <section id="about-me" className="scroll-mt-16">
      <Heading icon={MdPerson} title="About Me" />

      <div className="grid grid-cols-1 lg:grid-cols-6 gap-10 lg:gap-12 items-stretch">
        <Reveal className="hidden md:flex lg:col-span-2">
          <img
            src={selfieBoyGif}
            alt="Animated avatar of Devansh"
            className="w-full max-w-sm lg:max-w-none mx-auto h-full object-cover rounded-xl"
          />
        </Reveal>

        <Reveal
          delay={100}
          className="lg:col-span-4 space-y-4 leading-relaxed text-neutral-700 dark:text-neutral-300"
        >
          {aboutMeParagraphs.map((paragraph, index) => {
            if (paragraph.includes(profile.email)) {
              const [before, after] = paragraph.split(profile.email);
              return (
                <p key={index}>
                  {before}
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-semibold text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    {profile.email}
                  </a>
                  {after}
                </p>
              );
            }
            return <p key={index}>{paragraph}</p>;
          })}
        </Reveal>
      </div>
    </section>
  );
};

export default AboutMe;
