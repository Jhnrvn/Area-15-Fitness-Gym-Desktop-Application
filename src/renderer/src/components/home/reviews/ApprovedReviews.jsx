// store
import useStore from "../../../store/global";
// components
import ReviewsCard from "./ReviewsCard";
import NothingToDisplay from "../../ui/NothingToDisplay";
import { RefreshBtn } from "../../ui/Buttons";
// react icons
import { MdReviews } from "react-icons/md";

const ReviewsHeader = () => {
  const setReviewsFetchTrigger = useStore(
    (state) => state.setReviewsFetchTrigger,
  );

  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <MdReviews className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">All Approved Gym Reviews</h2>
          <p className="text-xs text-gray-600">
            Display all approved gym reviews
          </p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <RefreshBtn
          className="hover:bg-gray-200"
          onClick={setReviewsFetchTrigger}
        />
      </div>
    </div>
  );
};

const RenderAllApprovedReviews = () => {
  const reviews = useStore((state) => state.reviews);
  const userReviews = reviews?.data;

  if (!reviews) {
    return <NothingToDisplay text="No Reviews" subtext="You have no reviews" />;
  }

  const approvedReviews = userReviews.filter((review) => review.approved);

  if (!reviews || approvedReviews.length === 0) {
    return (
      <NothingToDisplay
        text="No Approved Reviews"
        subtext="Check All Reviews Tab for all reviews"
      />
    );
  }

  return (
    <>
      {approvedReviews.map((review) => {
        return <ReviewsCard key={review.id} review={review} />;
      })}
    </>
  );
};

const ReviewsList = () => {
  return (
    <div className="flex min-h-150 flex-col gap-3 p-3">
      <ReviewsHeader />
      <div className="">
        <RenderAllApprovedReviews />
      </div>
    </div>
  );
};

const ApprovedReviews = () => {
  return (
    <section className="flex h-full w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <ReviewsList />
    </section>
  );
};

export default ApprovedReviews;
