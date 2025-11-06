// React hooks
import { useState, useEffect } from "react";
// Zustand store
import useStore from "../../../store/global";
// components
import Spinner from "../../ui/Spinner";
// Image placeholder
import noImage from "../../../assets/imgs/preview_placeholder.svg";
// validations
import editEquipmentValidation from "./validations/edit-equipment";
// services
import { editEquipment } from "../../../services/equipment";

const EditEquipmentBtns = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  const equipmentInfo = useStore((state) => state.equipmentInfo);
  const editEquipmentForm = useStore((state) => state.editEquipmentForm);
  const clearEditEquipmentForm = useStore(
    (state) => state.clearEditEquipmentForm,
  );
  const closeEquipmentInfo = useStore((state) => state.closeEquipmentInfo);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setEquipmentFetchTrigger = useStore(
    (state) => state.setEquipmentFetchTrigger,
  );

  const editEquipmentHandler = async () => {
    try {
      setLoading(true);
      const res = await editEquipment(equipmentInfo, editEquipmentForm);
      if (!res.success) throw new Error(res.message);

      setModal({
        header: "Success!",
        message: res.message,
        success: true,
      });
      setEquipmentFetchTrigger();
      closeEquipmentInfo();
    } catch (error) {
      return setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const editEquipmentPrompt = () => {
    const message = editEquipmentValidation(equipmentInfo, editEquipmentForm);
    if (!message.success) return setModal(message);
    setModal({
      header: "Update Equipment?",
      message: "Are you sure you want to update this equipment details?",
      success: false,
    });
    setModalAction(() => {
      editEquipmentHandler();
    });
  };

  return (
    <div className="mt-2 flex justify-end gap-3">
      <button
        type="button"
        onClick={clearEditEquipmentForm}
        className="flex h-8 w-20 cursor-pointer items-center justify-center rounded-sm bg-red-500 text-sm text-white transition-colors duration-300 ease-in-out hover:bg-red-600"
      >
        Cancel
      </button>
      <button
        type="button"
        disabled={loading}
        onClick={editEquipmentPrompt}
        className="flex h-8 w-20 cursor-pointer items-center justify-center rounded-sm bg-emerald-600 text-sm text-white transition-colors duration-300 ease-in-out hover:bg-emerald-700"
      >
        {loading ? <Spinner className="size-5 fill-white" /> : "Save"}
      </button>
    </div>
  );
};

const EditEquipmentForm = () => {
  // Zustand state & actions
  const editEquipmentForm = useStore((state) => state.editEquipmentForm);
  const setEditEquipmentForm = useStore((state) => state.setEditEquipmentForm);
  const setEditEquipmentImage = useStore(
    (state) => state.setEditEquipmentImage,
  );
  const clearEditEquipmentForm = useStore(
    (state) => state.clearEditEquipmentForm,
  );

  const [preview, setPreview] = useState(null);

  // Reset preview when form is cleared
  useEffect(() => {
    if (!editEquipmentForm) setPreview(null);
  }, [editEquipmentForm]);

  // Handle file change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        setEditEquipmentImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated equipment:", editEquipmentForm);
    // TODO: Send PATCH or PUT request to backend
    // Example: axios.patch(`/api/v1/equipment/${editEquipmentForm._id}`, editEquipmentForm)
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-md bg-white"
    >
      <h2 className="text-center text-lg font-semibold text-gray-800">
        Edit Equipment Details
      </h2>

      {/* Equipment Name */}
      <div className="flex w-full gap-3">
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="equipment_name" className="text-sm font-medium">
            Equipment Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="equipment_name"
            name="equipment_name"
            value={editEquipmentForm?.equipment_name || ""}
            onChange={setEditEquipmentForm}
            placeholder="e.g. Stationary Bike"
            className="h-10 rounded-sm bg-gray-50 px-3 text-sm ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          />
        </div>

        {/* Equipment Type */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="equipment_type" className="text-sm font-medium">
            Equipment Type <span className="text-red-500">*</span>
          </label>
          <select
            id="equipment_type"
            name="equipment_type"
            value={editEquipmentForm?.equipment_type || ""}
            onChange={setEditEquipmentForm}
            className="h-10 rounded-sm bg-gray-50 px-3 text-sm ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          >
            <option value="">Select type</option>
            <option value="Cardio Machines">Cardio Machines</option>
            <option value="Strength Machines">Strength Machines</option>
            <option value="Free Weights">Free Weights</option>
            <option value="Benches & Racks">Benches & Racks</option>
            <option value="Functional Training">Functional Training</option>
            <option value="Bodyweight Equipment">Bodyweight Equipment</option>
            <option value="Core & Ab Training">Core & Ab Training</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        {/* Equipment Condition */}
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="equipment_condition" className="text-sm font-medium">
            Equipment Condition <span className="text-red-500">*</span>
          </label>
          <select
            id="equipment_condition"
            name="equipment_condition"
            value={editEquipmentForm?.equipment_condition || ""}
            onChange={setEditEquipmentForm}
            className="h-10 rounded-sm bg-gray-50 px-3 text-sm ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          >
            <option value="">Select condition</option>
            <option value="new">New</option>
            <option value="like-new">Like New</option>
            <option value="used-good">Used — Good Condition</option>
            <option value="fair">Fair Condition</option>
            <option value="poor">Poor Condition</option>
          </select>
        </div>
      </div>

      {/* Equipment Description */}
      <div className="flex w-full gap-5">
        <div className="flex w-full flex-col gap-1">
          <label
            htmlFor="equipment_description"
            className="text-sm font-medium"
          >
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="equipment_description"
            name="equipment_description"
            value={editEquipmentForm?.equipment_description || ""}
            onChange={setEditEquipmentForm}
            placeholder="Enter equipment description..."
            className="h-full rounded-sm bg-gray-50 p-3 text-sm ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          />
        </div>

        {/* Equipment Image */}
        <div className="flex w-70 flex-col gap-1">
          <label htmlFor="equipment_image" className="text-sm font-medium">
            Equipment Image <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-col gap-5">
            <div className="flex h-60 max-w-70 min-w-70 items-center justify-center overflow-hidden rounded border border-dashed bg-gray-50">
              <img
                src={preview || editEquipmentForm?.equipment_image || noImage}
                alt="preview"
                className="h-full w-full object-cover"
              />
            </div>
            <input
              type="file"
              id="equipment_image"
              accept="image/*"
              onChange={handleImageChange}
              className="h-10 w-full rounded-sm bg-gray-50 px-3 text-sm ring-1 ring-gray-500 file:mt-2 file:mr-3 file:rounded-sm file:border-0 file:bg-gray-700 file:px-3 file:py-1 file:text-xs file:font-medium file:text-white hover:file:bg-gray-800 focus:outline-gray-700"
            />
          </div>
          {/* Preview */}
        </div>
      </div>

      {/* Buttons */}
      <EditEquipmentBtns />
    </form>
  );
};

export default EditEquipmentForm;
