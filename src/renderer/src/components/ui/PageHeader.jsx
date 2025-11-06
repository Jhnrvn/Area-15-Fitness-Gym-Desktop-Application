const PageHeader = ({ header, subheader }) => {
  return (
    <div className="-space-y-1">
      <h1 className="text-lg font-light">{header}</h1>
      <p className="text-2xl font-semibold">{subheader}</p>
    </div>
  );
};

export default PageHeader;
