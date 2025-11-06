// store
import useStore from "../store/global";
// react router
import { Outlet } from "react-router";
// components
import Profile_Nav from "../components/home/admin/Profile_Nav";
import PageHeader from "../components/ui/PageHeader";
import AdminProfile from "../components/home/admin/AdminProfile";
import ChangePassword from "../components/home/admin/ChangePassword";
// admin form components
import {
  AdminPersonalInformation,
  AdminContactInformation,
  AdminInformationRemainder,
} from "../components/home/admin/AdminFormComponents";

const PersonalInfoHeader = () => {
  return (
    <div className="bg-a15fg-black rounded-t-md p-3 text-white">
      <h1 className="font-semibold">Admin Profile</h1>
      <p className="text-xs">
        Manage your personal information and account settings.
      </p>
    </div>
  );
};

const ChangePasswordHeader = () => {
  return (
    <div className="bg-a15fg-black rounded-t-md p-3 text-white">
      <h1 className="font-semibold">Change Password</h1>
      <p className="text-xs">Update your password for enhanced security.</p>
    </div>
  );
};

// content of the profile main component
const ProfilePageContent = () => {
  return (
    <div className="flex gap-5 pb-5">
      {/* display the profile information of the admin */}
      <div className="w-full">
        <PersonalInfoHeader />
        <div className="flex w-full flex-col gap-5 rounded-md border border-gray-300 p-5">
          <AdminProfile />
          <div className="px-2 text-xs italic"></div>
          <AdminPersonalInformation />
          <AdminContactInformation />
          <AdminInformationRemainder />
        </div>
      </div>
      {/* display the change password form */}
      <div className="w-full">
        <ChangePasswordHeader />
        <div className="flex w-full flex-col gap-5 rounded-md border border-gray-300 p-5">
          <ChangePassword />
        </div>
      </div>
    </div>
  );
};

const ProfilePage = () => {
  return (
    <section className="w-full">
      <div className="min-h-screen p-3">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3">
          <div className="inset-shadow-md flex w-full justify-between rounded-sm bg-white p-3 shadow-sm ring-1 ring-neutral-300">
            <Profile_Nav />
          </div>
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
