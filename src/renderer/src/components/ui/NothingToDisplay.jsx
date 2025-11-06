import defaultImage from "../../assets/imgs/waiting.png";

const NothingToDisplay = ({ text, subtext, img }) => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5">
      <img
        src={img || defaultImage}
        alt="illustration image"
        className="size-60"
      />
      <div>
        <h1 className="text-center text-lg font-semibold">{text}</h1>
        <p className="text-center text-sm text-gray-500">{subtext}</p>
      </div>
    </div>
  );
};

export default NothingToDisplay;
