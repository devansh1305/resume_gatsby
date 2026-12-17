import Social from "../components/Social";
import { profile } from "../data/profile";

const Footer = () => {
  return (
    <footer className="border-t border-neutral-200/80 dark:border-neutral-800 pt-10 pb-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
      <div className="text-center sm:text-left space-y-1">
        <div>
          &copy; {new Date().getFullYear()} {profile.name}. Licensed under MIT.
        </div>
        <div>Built with React, Vite, and Tailwind CSS.</div>
      </div>

      <Social />
    </footer>
  );
};

export default Footer;
