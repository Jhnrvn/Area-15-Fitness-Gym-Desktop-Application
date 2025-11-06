import useStore from "../../../store/global";

const AdminPersonalInformation = () => {
  // state and actions from global store
  const newUserInfo = useStore((state) => state.newUserInfo);
  const setNewUserInfo = useStore((state) => state.setNewUserInfo);
  const editInfoStatus = useStore((state) => state.editInfoStatus);

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h1 className="font-semibold">Personal Information</h1>
      </div>
      <div className="flex gap-3">
        {/* first name input */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="e.g. Juan"
            value={newUserInfo?.firstName || ""}
            onChange={(e) => setNewUserInfo(e)}
            disabled={!editInfoStatus}
            className={`h-10 rounded-sm border-2 p-2 text-center text-sm font-medium ${!editInfoStatus ? "border-gray-100 bg-gray-100 text-gray-500 outline-gray-100" : "border-gray-400"}`}
          />
          <p className="text-sm text-gray-400">
            Please provide your first name
          </p>
        </div>

        {/* last name input */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={newUserInfo?.lastName || ""}
            onChange={(e) => setNewUserInfo(e)}
            disabled={!editInfoStatus}
            className={`h-10 rounded-sm border-2 p-2 text-center text-sm font-medium ${!editInfoStatus ? "border-gray-100 bg-gray-100 text-gray-500 outline-gray-100" : "border-gray-400"}`}
          />
          <p className="text-sm text-gray-400">Please provide your last name</p>
        </div>
      </div>
    </div>
  );
};

const AdminContactInformation = () => {
  // state and actions from global store
  const newUserInfo = useStore((state) => state.newUserInfo);
  const setNewUserInfo = useStore((state) => state.setNewUserInfo);
  const editInfoStatus = useStore((state) => state.editInfoStatus);

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h1 className="font-semibold">Contact Information</h1>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {/* email input */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="e.g. Juan"
            value={newUserInfo?.email || ""}
            onChange={(e) => setNewUserInfo(e)}
            disabled={!editInfoStatus}
            className={`h-10 rounded-sm border-2 p-2 text-center text-sm font-medium ${!editInfoStatus ? "border-gray-100 bg-gray-100 text-gray-500 outline-gray-100" : "border-gray-400"}`}
          />
          <p className="text-sm text-gray-400">
            Please provide your email address
          </p>
        </div>
      </div>
    </div>
  );
};

// admin information remainder displayed below the admin profile form
const AdminInformationRemainder = () => {
  return (
    <div className="rounded-md border border-blue-400 bg-blue-100 p-3 text-sm text-blue-700">
      Admins are required to keep their profile information accurate and up to
      date. This is essential for the security of your account and the integrity
      of the system.
    </div>
  );
};

export {
  AdminPersonalInformation,
  AdminContactInformation,
  AdminInformationRemainder,
};
