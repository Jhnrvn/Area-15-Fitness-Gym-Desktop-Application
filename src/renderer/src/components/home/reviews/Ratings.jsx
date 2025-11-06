// react icons
import { IoStar, IoStarOutline } from "react-icons/io5";

const Ratings = ({ review }) => {
  // Math methods
  const { abs, round } = Math;
  const rating = round(abs(review.rating));

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium"> {review.title}</p>
      <div className="flex items-center gap-2">
        <p className="mt-[0.2rem] text-sm">{rating.toFixed(1)}</p>
        <div className="flex items-center gap-1">
          {Array(rating)
            .fill(0)
            .map((_, index) => {
              return <IoStar key={index} className="text-a15fg-yellow" />;
            })}

          {Array(5 - rating)
            .fill(0)
            .map((_, index) => {
              return <IoStarOutline key={index} className="text-gray-400" />;
            })}
        </div>
      </div>
    </div>
  );
};

export default Ratings;
