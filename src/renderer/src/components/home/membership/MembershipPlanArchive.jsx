// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import Spinner from "../../ui/Spinner";
// react icons
import { MdUnarchive } from "react-icons/md";
// helpers
import { displayDuration } from "../../../utils/membership_plan_helper";
// services
import { unarchiveMembershipPlan } from "../../../services/membership-plans";

const Header = () => {
  return (
    <div>
      <h1 className="text-lg font-medium">Archived Membership Plans</h1>
    </div>
  );
};

const ArchivedPlanCard = ({ plan }) => {
  // loading
  const [loading, setLoading] = useState(false);

  // state and action from store
  const user = useStore((state) => state.user);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const hideModal = useStore((state) => state.hideModal);
  const setMembershipsFetchTrigger = useStore(
    (state) => state.setMembershipsFetchTrigger,
  );

  const unarchiveMembershipPlanHandler = async () => {
    try {
      hideModal();
      setLoading(true);
      const res = await unarchiveMembershipPlan(plan._id, user.role);

      if (!res.success) throw new Error(res.message);

      setModal({
        header: "Success!",
        message: res.message,
        success: true,
      });

      setMembershipsFetchTrigger();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const unarchivePlan = () => {
    setModal({
      header: "Unarchive Plan",
      message: "Are you sure you want to unarchive this plan?",
      success: true,
    });
    setModalAction(() => unarchiveMembershipPlanHandler());
  };

  return (
    <div className="flex items-center justify-between rounded-sm border border-gray-300 p-3">
      <div>
        <h1 className="font-medium">{plan.plan_name}</h1>
        <p className="text-xs text-gray-500">
          {displayDuration(plan.plan_duration).description}
        </p>
      </div>
      <button
        type="button"
        disabled={loading}
        onClick={unarchivePlan}
        className="flex h-8 w-25 items-center justify-center gap-1 rounded-sm bg-emerald-600 text-xs text-white"
      >
        {loading ? (
          <Spinner className="size-5 fill-white" />
        ) : (
          <>
            <MdUnarchive className="size-4" />
            Unarchive
          </>
        )}
      </button>
    </div>
  );
};

const CloseBtn = () => {
  const setShowArchivedPlans = useStore((state) => state.setShowArchivedPlans);
  return (
    <button
      type="button"
      onClick={() => setShowArchivedPlans(false)}
      className="cursor-pointer rounded-sm bg-gray-200 px-3 py-1 text-sm transition-colors duration-300 ease-in hover:bg-gray-300"
    >
      Close
    </button>
  );
};

const MembershipPlanArchive = () => {
  const archivedMemberships = useStore((state) => state.archivedMemberships);
  const len = archivedMemberships.length;
  return (
    <section className="fixed top-0 left-0 z-40 flex h-full w-full items-center justify-center bg-black/40">
      <div className="w-full max-w-150">
        <AnimatedContent
          distance={0}
          direction="vertical"
          reverse={true}
          duration={0.3}
          ease="power3.out"
          initialOpacity={0.1}
          animateOpacity
          scale={1.1}
          threshold={0.3}
          delay={0}
        >
          <div className="flex h-100 w-150 flex-col gap-3 rounded-md bg-white p-5">
            <Header />
            <div className="flex max-h-70 min-h-70 flex-col gap-3 overflow-scroll rounded-sm border border-gray-300 p-3">
              {len > 0 ? (
                archivedMemberships.map((plan) => (
                  <ArchivedPlanCard key={plan._id} plan={plan} />
                ))
              ) : (
                <p className="text-sm text-gray-500">
                  No archived membership plans.
                </p>
              )}
            </div>
            <div className="flex justify-end">
              <CloseBtn />
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default MembershipPlanArchive;
