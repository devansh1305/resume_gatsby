const Heading = ({ icon: Icon, title }) => {
  return (
    <div className="section-heading flex items-center pb-8">
      <Icon className="mr-2.5 text-sm" aria-hidden="true" />
      <h2 className="font-bold uppercase tracking-wider text-sm leading-none">
        {title}
      </h2>
    </div>
  );
};

export default Heading;
