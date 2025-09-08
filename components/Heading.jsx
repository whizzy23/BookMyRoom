const Heading = ({ title, className = "" }) => {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-3 animate-fade-in-down">
        {title}
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mt-4 rounded-full animate-fade-in-up"></div>
    </div>
  );
};

export default Heading;