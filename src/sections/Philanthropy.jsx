import { FaAngleRight, FaBoxOpen } from "react-icons/fa";
import Heading from "../components/Heading";
import Reveal from "../components/Reveal";
import { philanthropy } from "../data/profile";

const Philanthropy = () => {
  return (
    <section id="philanthropy" className="scroll-mt-16">
      <Heading icon={FaBoxOpen} title="Philanthropy" />

      <div className="space-y-4">
        {philanthropy.map((item, index) => (
          <Reveal
            key={item.id}
            delay={index * 100}
            className="flex items-start"
          >
            <FaAngleRight
              className="mt-1 mr-4 shrink-0 text-primary-500"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-semibold text-base text-neutral-900 dark:text-neutral-100">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Philanthropy;
