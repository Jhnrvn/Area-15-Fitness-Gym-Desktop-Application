// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import { BasicInfoInputs, EquipmentImageInput } from "./AddEquipmentComponents";
import { ActionBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
// react icons
import { RiAddBoxFill } from "react-icons/ri";
// validation
import addEquipmentValidation from "./validations/add-equipment";
// services
import { addEquipment } from "../../../services/equipment";

const AddEquipmentHeader = () => {
  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <RiAddBoxFill className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">Add Equipment</h2>
          <p className="text-xs text-gray-600">
            Add Gym Equipment - Fill in the details below to register new
            equipment.
          </p>
        </div>
      </div>
    </div>
  );
};

// adding new equipment buttons
const AddEquipmentButtons = ({ loading }) => {
  const clearGymEquipment = useStore((state) => state.clearGymEquipment);

  return (
    <div className="mt-10 flex items-center justify-end">
      <div className="flex w-100 gap-3">
        <ActionBtn
          text="Clear"
          onClick={clearGymEquipment}
          className="bg-red-500 text-white hover:bg-red-600"
        />
        <ActionBtn
          text={loading ? "" : "Add"}
          type="submit"
          disabled={loading}
          className="bg-a15fg-black text-white"
        >
          {loading && <Spinner className="fill-a15fg-yellow size-7" />}
        </ActionBtn>
      </div>
    </div>
  );
};

const AddEquipmentForm = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  // state and setter from store (equipment slice)
  const gymEquipment = useStore((state) => state.gymEquipment);
  const setModal = useStore((state) => state.setModal);
  const clearGymEquipment = useStore((state) => state.clearGymEquipment);
  const setEquipmentFetchTrigger = useStore(
    (state) => state.setEquipmentFetchTrigger,
  );

  // adding new equipment
  const addEquipmentHandler = async (e) => {
    e.preventDefault();
    const message = addEquipmentValidation(gymEquipment);
    if (!message.success) {
      return setModal(message);
    }

    try {
      setLoading(true);
      const response = await addEquipment(gymEquipment);

      if (!response.success) {
        const error = new Error(response.message);
        throw error;
      }
      setModal(response);
      clearGymEquipment();
      setEquipmentFetchTrigger();
    } catch (error) {
      setModal({ header: "Error!", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-150 flex-col gap-3 p-3">
      <AddEquipmentHeader />
      <form onSubmit={(e) => addEquipmentHandler(e)}>
        <div className="flex gap-5">
          <BasicInfoInputs />
          <EquipmentImageInput />
        </div>
        <div>
          <AddEquipmentButtons loading={loading} />
        </div>
      </form>
    </div>
  );
};

const AddEquipment = () => {
  return (
    <section className="flex h-full w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <AddEquipmentForm />
    </section>
  );
};

export default AddEquipment;
