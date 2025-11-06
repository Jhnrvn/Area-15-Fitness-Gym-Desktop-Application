// store
import useStore from "../../../store/global";
// components
import Ratings from "./Ratings";
// helper
import timeAgo from "./helpers/timeAge";

const MemberProfile = ({ review }) => {
  return (
    <div className="w-20">
      <img
        src={review.member.profile_picture}
        alt="member profile icon"
        className="size-13 rounded-full"
      />
      <div></div>
    </div>
  );
};

const MemberName = ({ review }) => {
  const name = review.member.firstName + " " + review.member.lastName;

  return (
    <div className="flex justify-between">
      <p className="text-sm font-medium">{name}</p>
      <p className="text-xs text-gray-500">{timeAgo(review.createdAt)}</p>
    </div>
  );
};

const ReviewDescription = ({ review }) => {
  return (
    <div className="flex flex-col gap-2">
      <p className="line-clamp-1 text-xs">"{review.comment}"</p>
    </div>
  );
};

const ReviewsCard = ({ review }) => {
  const setViewReview = useStore((state) => state.setViewReview);

  return (
    <div
      onClick={() => setViewReview(review)}
      className="flex cursor-pointer border-b border-gray-300 p-5 transition-colors duration-300 ease-in-out hover:bg-gray-50"
    >
      <MemberProfile review={review} />
      <div className="flex w-full flex-col gap-2">
        <MemberName review={review} />
        <Ratings review={review} />
        <ReviewDescription review={review} />
      </div>
    </div>
  );
};

export default ReviewsCard;
