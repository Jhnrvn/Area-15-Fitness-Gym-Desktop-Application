import AddPlansForm from "./AddPlansForm";
import PreviewPlan from "./PreviewPlan";
import { FaLightbulb } from "react-icons/fa6";

const QuickTips = () => {
  return (
    <div className="bg-a15fg-black flex flex-col gap-2 rounded-md p-5 text-white">
      <div className="flex items-center gap-2">
        <p>Quick Tips </p>
        <FaLightbulb className="text-a15fg-yellow" />
      </div>
      <p className="text-justify text-xs">
        Easily manage and customize membership plans to attract more members and
        maximize revenue.
      </p>
    </div>
  );
};

const AddPlans = () => {
  return (
    <section className="flex min-h-screen gap-3">
      <AddPlansForm />
      <div className="flex w-150 min-w-80 flex-col gap-3">
        <PreviewPlan />
        <QuickTips />
      </div>
    </section>
  );
};

export default AddPlans;
