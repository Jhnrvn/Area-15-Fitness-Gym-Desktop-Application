import {
  PlanBasicInfo,
  PlanFeatures,
  PlanDescription,
} from "./AddPlanFormComponents";

const FormHeader = () => {
  return (
    <div className="border-a15fg-black 3 border-b-8 p-3">
      <h1 className="font-semibold">Plan Details</h1>
      <p className="text-xs text-gray-500">
        Enter the basic information for your membership plan
      </p>
    </div>
  );
};

const AddPlansForm = () => {
  return (
    <form className="h-full w-full rounded-md bg-white shadow-sm ring-1 ring-neutral-300">
      <FormHeader />
      <div className="flex flex-col gap-5 p-3">
        <PlanBasicInfo />
        <PlanFeatures />
        <PlanDescription />
      </div>
    </form>
  );
};

export default AddPlansForm;
