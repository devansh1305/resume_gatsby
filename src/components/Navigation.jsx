import { IoIosMoon, IoIosSunny } from "react-icons/io";
import { useTheme } from "../context/ThemeContext";
import { sections } from "../data/profile";
import iconImg from "../images/icon.png";
import Tooltip from "./Tooltip";

const Navigation = () => {
  const { dark, toggleDark } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = id => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-3 backdrop-blur-md bg-white/80 dark:bg-[#121212]/80 lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:flex-col lg:bg-transparent lg:dark:bg-transparent lg:backdrop-blur-none lg:p-4"
    >
      <Tooltip title="Go to Top" placement="right">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md"
        >
          <img
            src={iconImg}
            alt="Devansh Panirwala monogram"
            className="nav-logo h-10 w-10 lg:h-12 lg:w-12 object-contain"
          />
        </button>
      </Tooltip>

      <div className="hidden md:flex lg:flex-col items-center gap-1 lg:gap-2">
        {sections.map(section => {
          const Icon = section.icon;
          return (
            <Tooltip key={section.id} title={section.title} placement="right">
              <button
                type="button"
                onClick={() => scrollToSection(section.id)}
                aria-label={`Jump to ${section.title}`}
                className="p-2 text-base opacity-65 hover:opacity-100 hover:text-primary-500 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md"
              >
                <Icon aria-hidden="true" />
              </button>
            </Tooltip>
          );
        })}
      </div>

      <Tooltip
        title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        placement="right"
      >
        <button
          type="button"
          onClick={toggleDark}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="flex h-9 w-9 items-center justify-center rounded-full text-lg cursor-pointer hover:text-primary-500 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
        >
          {dark ? (
            <IoIosMoon aria-hidden="true" />
          ) : (
            <IoIosSunny aria-hidden="true" />
          )}
        </button>
      </Tooltip>
    </nav>
  );
};

export default Navigation;
