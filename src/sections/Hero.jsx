import { useState } from "react";
import Social from "../components/Social";
import { profile } from "../data/profile";
import logoImg from "../images/logo.png";
import photoImg from "../images/photo.png";

const Hero = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = event => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: relX * 16, y: relY * 16 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="min-h-[min(100vh,52rem)] flex items-center pt-20 pb-12 lg:py-16"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-2 flex justify-center">
          <div
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            }}
            className="w-60 sm:w-72 lg:w-full max-w-sm transition-transform duration-200 ease-out"
          >
            <img
              src={photoImg}
              alt="Devansh Panirwala"
              className="w-full h-auto rounded-full shadow-xl ring-2 ring-primary-500/25"
            />
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left">
          <img
            src={logoImg}
            alt="Devansh Panirwala signature wordmark"
            className="w-full max-w-md max-h-28 object-contain dark:brightness-125"
          />

          <h1 className="sr-only">
            {profile.name} — {profile.role}
          </h1>

          <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-2">
            {profile.tagline.map(item => (
              <span
                key={item}
                className="rounded-full border border-neutral-300 dark:border-neutral-700/80 bg-neutral-100/80 dark:bg-neutral-800/60 px-3.5 py-1 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-6">
            <Social />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
