// store
import useStore from "../../../store/global";
// react icons
import { MdAdminPanelSettings, MdEdit, MdClose } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
// helper
import { formatDate, isUpdateAllowed } from "../../../utils/date_helpers";
import { formValidation } from "../../../utils/update_admin_Info_helpers";
// api
import { updateAdminInfo } from "../../../api/home";

const AdminProfile = () => {
  // state and actions from global store
  const user = useStore((state) => state.user);
  const admin = user?.name;
  const newUserInfo = useStore((state) => state.newUserInfo);
  const editInfoStatus = useStore((state) => state.editInfoStatus);
  const setEditInfoStatus = useStore((state) => state.setEditInfoStatus);
  const getAdminProfile = useStore((state) => state.getAdminProfile);
  const updateBtnStatus = useStore((state) => state.updateBtnStatus);
  const setAdminUpdateInfoTrigger = useStore(
    (state) => state.setAdminUpdateInfoTrigger,
  );
  const setModal = useStore((state) => state.setModal);

  // function to enable or disable the edit form
  function enableEditHandler(e) {
    if (!e.target.tagName !== undefined) {
      setEditInfoStatus();
    }
  }

  // function to validate the new admin info and send a request
  async function updateInfoHandler() {
    const message = formValidation(newUserInfo);
    if (!message.success) {
      return setModal(message);
    }

    const response = await updateAdminInfo(newUserInfo);

    if (response.success) {
      setAdminUpdateInfoTrigger();
      setEditInfoStatus();
    }
    setModal(response);
  }

  // checks if the update is allowed using the function helper
  const updateAllowed = isUpdateAllowed(user?.last_update);

  return (
    <div className="b flex items-center gap-5">
      {/* admin profile image */}
      <div className="relative min-w-25">
        <img
          src={user.profile_picture}
          alt="user profile"
          className="size-25"
        />
        <div
          title="Change profile picture"
          onClick={getAdminProfile}
          className="absolute right-3 bottom-0 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border bg-yellow-300 p-2 transition-colors duration-300 ease-in-out hover:bg-yellow-400"
        >
          <MdEdit className="min-h-4 min-w-4" />
        </div>
      </div>
      {/* admin name and role */}
      <div className="flex min-w-50 flex-col gap-1">
        <div>
          <p className="truncate text-lg font-semibold">
            {admin?.firstName + " " + admin?.lastName}
          </p>
          <div className="flex items-center gap-2 text-blue-500">
            <MdAdminPanelSettings className="size-5" />
            <p>{user?.role}</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 italic">
          Last updated: {formatDate(user?.last_update)}
        </p>
      </div>
      {/* edit and update buttons */}
      <div className="flex w-full justify-end">
        <div className="flex h-full gap-2">
          {/* enable or disable the editing mode */}
          <button
            onClick={(e) => enableEditHandler(e)}
            title={
              !isUpdateAllowed?.isAllowed
                ? `Update restricted. Try again in ${updateAllowed?.daysLeft} day(s).`
                : editInfoStatus
                  ? "Close"
                  : "Edit"
            }
            disabled={!updateAllowed?.isAllowed}
            className={`rounded-sm border bg-gray-100 p-2 text-gray-600 ${editInfoStatus ? "border-red-400 bg-red-100 text-red-500 hover:bg-red-200" : "hover:bg-gray border-gray-300"} ${!updateAllowed?.isAllowed ? "cursor-not-allowed" : "cursor-pointer"}`}
          >
            {editInfoStatus ? <MdClose /> : <FiEdit />}
          </button>

          {/* update admin info button */}
          <button
            onClick={updateInfoHandler}
            disabled={updateBtnStatus}
            className={`rounded-sm border border-green-400 bg-green-100 p-2 text-xs text-green-700 ${updateBtnStatus ? "cursor-not-allowed" : "cursor-pointer hover:bg-green-200"} `}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
