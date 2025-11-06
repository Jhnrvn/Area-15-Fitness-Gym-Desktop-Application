// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
import { ActionBtn } from "../../ui/Buttons";
// services
import { grantPermission } from "../../../services/staff";

const PermissionButtons = () => {
  // loading state
  const [loading, setLoading] = useState(false);
  // state and setter from  store (staff slice)
  const permission = useStore((state) => state.permission);
  const closePermission = useStore((state) => state.closePermission);
  const setModal = useStore((state) => state.setModal);
  const setFetchStaffTrigger = useStore((state) => state.setFetchStaffTrigger);
  const grandPermissionHandler = async () => {
    try {
      setLoading(true);
      const res = await grantPermission(permission);

      if (!res.success) {
        const error = new Error(res.message);
        throw error;
      }

      setModal(res);
      closePermission();
      setFetchStaffTrigger();
    } catch (error) {
      return setModal({
        header: "Error! ",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-end gap-3">
      <ActionBtn
        text="Cancel"
        onClick={() => closePermission()}
        className="bg-red-500 text-sm text-white"
      />
      <ActionBtn
        text="Confirm"
        disabled={!permission.isAgree}
        onClick={grandPermissionHandler}
        className={`text-sm ${permission.isAgree ? "bg-emerald-600 text-white" : "bg-emerald-800 text-gray-300"}`}
      />
    </div>
  );
};

export default PermissionButtons;
