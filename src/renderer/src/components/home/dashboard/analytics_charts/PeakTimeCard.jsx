import { FaRegClock } from "react-icons/fa6";

const PeakTimeCard = () => {
  return (
    <div className="bg-a15fg-black flex flex-col items-center justify-center gap-2 rounded-xs p-5 text-white">
      <div className="flex flex-col gap-2">
        <h2 className="text-a15fg-yellow text-center text-sm font-medium">
          Peak Time
        </h2>
        <div className="flex flex-col items-center gap-2">
          <FaRegClock className="size-7" />
          <div className="text-center flex gap-1 flex-col">
            <p className="text-xs">12:00 AM - 10:00 PM</p>
            <p className="text-[10px]">Most crowded time</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeakTimeCard;
