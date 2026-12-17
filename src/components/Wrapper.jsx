import Navigation from "./Navigation";

const Wrapper = ({ children }) => {
  return (
    <div className="min-h-screen bg-white text-[#222222] dark:bg-[#121212] dark:text-[#dddddd] transition-colors duration-200 ease-in-out">
      <Navigation />
      <main className="mx-auto max-w-6xl px-6 sm:px-10 lg:pl-24 lg:pr-12">
        {children}
      </main>
    </div>
  );
};

export default Wrapper;
