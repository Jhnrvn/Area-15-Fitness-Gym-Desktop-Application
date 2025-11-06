// components
import AdminProfile from "../admin/AdminProfile";
import ChangePassword from "../admin/ChangePassword";
// admin form components
import {
  AdminPersonalInformation,
  AdminContactInformation,
  AdminInformationRemainder,
} from "../admin/AdminFormComponents";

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

const ProfileDetails = () => {
  return (
    <div className="flex min-h-150 flex-col gap-5 border border-gray-300 bg-white p-3 shadow-sm">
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
    </div>
  );
};

export default ProfileDetails;
