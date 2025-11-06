// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import Spinner from "../../ui/Spinner";
import {
  EditPlanHeader,
  PlanBasicInfo,
  PlanFeatures,
  PlanDescription,
  ActionBtns,
} from "./EditMembershipPlanComponents";

const EditMembershipPlan = () => {
  return (
    <section className="fixed top-0 left-0 z-40 flex h-full w-full items-center justify-center bg-black/40">
      <div className="w-full max-w-200">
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
          <div className="flex h-150 max-h-150 w-200 flex-col gap-3 rounded-md bg-white p-5">
            <EditPlanHeader />
            <div className="flex h-full flex-col gap-3 overflow-scroll rounded-sm border border-gray-300 p-3">
              <PlanBasicInfo />
              <PlanFeatures />
              < PlanDescription/>
            </div>
            <ActionBtns />
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default EditMembershipPlan;
