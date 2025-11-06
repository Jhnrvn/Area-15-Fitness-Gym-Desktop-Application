const CountCard = ({
  className,
  icon,
  text = "add text",
  textColor,
  count = "0",
  children,
}) => {
  return (
    <div
      className={`flex w-full max-w-50 items-center border gap-3 rounded-sm p-5 pr-0 ${className}`}
    >
      <div
        className={`flex size-10 items-center justify-center rounded-sm ${icon}`}
      >
        {children}
      </div>
      <div className={textColor}>
        <h1 className={`text-sm ${textColor}`}>{text}</h1>
        <p className="text-xl font-medium">{count}</p>
      </div>
    </div>
  );
};

export default CountCard;
