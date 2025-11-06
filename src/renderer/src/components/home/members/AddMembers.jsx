// form components
import {
  MemberBasicInfo,
  MembershipDropdowns,
} from "./AddMemberFormComponents";
import { InformationPreview, QuickTips } from "./InformationPreview";

const AddNewMembersHeader = () => {
  return (
    <div className="p-3">
      <h1>Add New Members</h1>
      <p className="text-xs text-gray-500">
        Register and manage new gym members by filling out their details below.
      </p>
    </div>
  );
};

const AddMembers = () => {
  return (
    <section className="flex h-full w-full gap-3">
      <form className="w-full rounded-md bg-white shadow-sm ring-1 ring-neutral-300">
        <AddNewMembersHeader />
        <div className="flex flex-col gap-2">
          <div className="bg-a15fg-black w-full p-3 text-white">
            <h1 className="font-semibold">Personal Information</h1>
            <p className="text-xs">
              Basic member details and contact information. Fields marked with
              asterisk (<span className="text-red-400"> *</span> ) are required.
            </p>
          </div>
          <MemberBasicInfo />
          <div className="bg-a15fg-black w-full p-3 text-white">
            <h1 className="font-semibold">Membership Plan</h1>
            <p className="text-xs">
              Choose the membership plan for this member. Fields marked with
              asterisk (<span className="text-red-400"> *</span> ) are required.
            </p>
          </div>
          <MembershipDropdowns />
        </div>
      </form>
      <div className="flex flex-col gap-3">
        <InformationPreview />
        <QuickTips />
      </div>
    </section>
  );
};

export default AddMembers;
