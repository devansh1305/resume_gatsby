import { socialLinks } from "../data/profile";
import Tooltip from "./Tooltip";

const Social = () => {
  return (
    <div className="flex items-center gap-3">
      {socialLinks.map(item => {
        const Icon = item.icon;
        const isExternal = item.link.startsWith("http");

        return (
          <Tooltip key={item.title} title={item.title} placement="bottom">
            <a
              href={item.link}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              aria-label={item.title}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 ${item.bgClass}`}
            >
              <Icon className="text-sm" aria-hidden="true" />
            </a>
          </Tooltip>
        );
      })}
    </div>
  );
};

export default Social;
