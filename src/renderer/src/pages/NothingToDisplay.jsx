import waiting from "../assets/imgs/waiting.png";

const NothingToDisplay = ({ text, subtext }) => {
  return (
    <section className="flex min-h-60 w-full items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-5 p-5">
        <img src={waiting} alt="" className="size-50" />
        <div className="text-center">
          <h2 className="text-center font-medium">{text}</h2>
          <p className="text-sm text-gray-500">{subtext}</p>
        </div>
      </div>
    </section>
  );
};

export default NothingToDisplay;
