// store
import useStore from "../store/global";
// react router
import { Outlet } from "react-router";
// components
import Reviews_Nav from "../components/home/reviews/Reviews_Nav";
import CountCard from "../components/ui/CountCard";
// react icon
import { BiSolidCommentCheck } from "react-icons/bi";
import { MdTimer, MdReviews } from "react-icons/md";


const ReviewsPage = () => {
  const reviews = useStore((state) => state.reviews);
  return (
    <section className="scrollbar-hide w-full">
      <div className="min-h-screen p-3">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3">
          <div className="inset-shadow-md flex w-full justify-between rounded-sm bg-white p-3 shadow-sm ring-1 ring-neutral-300">
            <Reviews_Nav />
            <div className="flex w-full max-w-180  justify-end gap-3">
              <CountCard
                text="Total Reviews"
                textColor="text-blue-700"
                count={reviews?.total}
                icon="bg-blue-500"
                className="bg-blue-50 border-blue-400"
              >
                <MdReviews className="size-6 text-white" />
              </CountCard>

              <CountCard
                text="Approved"
                textColor="text-emerald-700"
                count={reviews?.approved}
                icon="bg-emerald-500"
                className="bg-emerald-50 border-emerald-400"
              >
                <BiSolidCommentCheck className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Pending"
                textColor="text-yellow-700"
                count={reviews?.pending}
                icon="bg-yellow-500"
                className="bg-yellow-50 border-yellow-400"
              >
                <MdTimer className="size-6 text-white" />
              </CountCard>
            </div>
          </div>
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default ReviewsPage;
