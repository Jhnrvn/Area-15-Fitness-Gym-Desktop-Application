// store
import useStore from "../../../store/global";
// components
import NothingToDisplay from "../../../pages/NothingToDisplay";
import { RefreshBtn } from "../../ui/Buttons";
import { MembershipPlanCard } from "../../ui/MembershipPlanCards";
// react icons
import { MdCardMembership } from "react-icons/md";

// button to show archived plans
const ArchiveBtn = () => {
  const setShowArchivedPlans = useStore((state) => state.setShowArchivedPlans);

  return (
    <button
      type="button"
      onClick={() => setShowArchivedPlans(true)}
      className="cursor-pointer rounded-sm bg-red-500 px-2 text-sm text-white transition-colors duration-300 ease-in hover:bg-red-600"
    >
      Archive
    </button>
  );
};

const MembershipPlanHeader = () => {
  const setMembershipsFetchTrigger = useStore(
    (state) => state.setMembershipsFetchTrigger,
  );
  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <MdCardMembership className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">Membership Plans</h2>
          <p className="text-xs text-gray-600">All Gym Membership Plans</p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <ArchiveBtn />
        <RefreshBtn
          className="hover:bg-gray-200"
          onClick={setMembershipsFetchTrigger}
        />
      </div>
    </div>
  );
};

const ViewPlans = () => {
  const memberships = useStore((state) => state.memberships);
  const len = memberships.length;

  return (
    <section className="flex w-full flex-col gap-5">
      <div className="flex min-h-150 flex-col gap-3 rounded-md bg-white p-3 shadow-sm ring-1 ring-neutral-300">
        <MembershipPlanHeader />

        <div>
          {len > 0 ? (
            <div className="grid grid-cols-3 gap-5 xl:grid-cols-4">
              {memberships.map((plan) => (
                <MembershipPlanCard key={plan._id} plan={plan} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[300px] items-center justify-center">
              <NothingToDisplay
                text="No Membership Plans Found"
                subtext="Add Membership Plans"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ViewPlans;
