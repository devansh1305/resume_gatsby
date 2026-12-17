const placementClasses = {
  right: "left-full top-1/2 -translate-y-1/2 ml-2.5",
  left: "right-full top-1/2 -translate-y-1/2 mr-2.5",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
};

const Tooltip = ({ title, placement = "top", children }) => {
  return (
    <div className="relative inline-flex items-center group">
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none absolute z-30 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium shadow-md opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 ${
          placementClasses[placement] || placementClasses.top
        }`}
      >
        {title}
      </span>
    </div>
  );
};

export default Tooltip;
