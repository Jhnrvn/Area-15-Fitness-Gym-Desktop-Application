// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import Spinner from "../../ui/Spinner";
// react icons
import { FiEdit } from "react-icons/fi";
import { MdDeleteForever } from "react-icons/md";
// services
import { deleteEquipment } from "../../../services/equipment";

const EquipmentImage = ({ image }) => {
  return (
    <div className="flex h-120 w-120 min-w-120 items-center justify-center overflow-hidden rounded-md border border-gray-300">
      <img
        src={image}
        alt="gym equipment"
        className="h-full w-full object-cover"
      />
    </div>
  );
};

const EquipmentDetails = ({ info }) => {
  return (
    <div className="flex w-full flex-col gap-6">
      <div>
        <h1 className="line-clamp-1 text-2xl">{info.equipment_name}</h1>
        <p className="bg-a15fg-yellow w-fit rounded-full px-3 py-1 text-xs font-medium">
          {info.equipment_type}
        </p>
      </div>
      <div>
        <h2 className="mb-1 text-sm font-medium">Condition:</h2>
        <p className="w-fit rounded-md bg-gray-200 p-1 px-2 text-xs">
          {info.equipment_condition}
        </p>
      </div>
      <div>
        <h2 className="mb-1 text-sm font-medium">Description:</h2>
        <div className="h-50 overflow-hidden rounded-md bg-gray-100 p-3">
          <p className="line-clamp-10 text-justify text-xs">
            {info.equipment_description}
          </p>
        </div>
      </div>
    </div>
  );
};

const EditButton = ({ info }) => {
  // loading state
  const [loading, setLoading] = useState(false);
  console.log(info._id);

  // action from store
  const user = useStore((state) => state.user);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setEquipmentFetchTrigger = useStore(
    (state) => state.setEquipmentFetchTrigger,
  );
  const closeEquipmentInfo = useStore((state) => state.closeEquipmentInfo);
  const setEditEquipment = useStore((state) => state.setEditEquipment);

  const deleteEquipmentHandler = async () => {
    try {
      setLoading(true);
      const res = await deleteEquipment(info._id);
      if (!res.success) throw new Error(res.message);

      setModal({
        header: "Success!",
        message: res.message,
        success: true,
      });

      setEquipmentFetchTrigger();
      closeEquipmentInfo();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteEquipmentPrompt = () => {
    setModal({
      header: "Delete equipment",
      message: "Are you sure you want to delete this equipment?",
      success: false,
    });

    setModalAction(() => {
      deleteEquipmentHandler();
    });
  };

  if (user.role !== "Admin") return null;

  return (
    <div className="flex w-full items-center">
      <div className="flex flex-col gap-2">
        <button
          title="Edit product"
          type="button"
          onClick={() => setEditEquipment(info)}
          className="w-fit cursor-pointer rounded-sm bg-gray-200 p-2 text-gray-700 transition-colors duration-300 hover:bg-gray-300"
        >
          <FiEdit className="size-5" />
        </button>

        <button
          title="delete product"
          type="button"
          disabled={loading}
          onClick={deleteEquipmentPrompt}
          className="w-fit cursor-pointer rounded-sm bg-red-600 p-2 text-white transition-colors duration-300 hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-700"
        >
          {loading ? (
            <Spinner className="size-5 fill-white" />
          ) : (
            <MdDeleteForever className="size-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export { EquipmentImage, EditButton, EquipmentDetails };
