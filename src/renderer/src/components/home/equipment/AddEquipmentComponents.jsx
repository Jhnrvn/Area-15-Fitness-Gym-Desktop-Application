// react hooks
import { useState, useEffect } from "react";
// store
import useStore from "../../../store/global";
// image
import noImage from "../../../assets/imgs/preview_placeholder_2.svg";

const BasicInfoInputs = () => {
  // state and setter from store (equipment slice)
  const gymEquipment = useStore((state) => state.gymEquipment);
  const setGymEquipment = useStore((state) => state.setGymEquipment);

  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="reporter_name" className="text-sm font-medium">
          Equipment Name <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="text"
          id="equipment_name"
          name="equipment_name"
          placeholder="e.g. Dumbbell"
          value={gymEquipment?.equipment_name || ""}
          onChange={(e) => setGymEquipment(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide equipment name.
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="reporterRole" className="text-sm font-medium">
          Equipment Type <span className="font-extrabold text-red-500">*</span>
        </label>
        <select
          id="equipment_type"
          name="equipment_type"
          value={gymEquipment?.equipment_type || ""}
          onChange={(e) => setGymEquipment(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        >
          <option value="">Select equipment type</option>
          <option value="Cardio Machines">Cardio Machines</option>
          <option value="Strength Machines">Strength Machines</option>
          <option value="Free Weights">Free Weights</option>
          <option value="Benches & Racks">Benches & Racks</option>
          <option value="Functional Training">Functional Training</option>
          <option value="Bodyweight Equipment">Bodyweight Equipment</option>
          <option value="Core & Ab Training">Core & Ab Training</option>
          <option value="Accessories">Accessories</option>
        </select>
        <p className="text-xs font-medium text-gray-700">
          Please select the type of equipment
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="reporterRole" className="text-sm font-medium">
          Equipment Condition{" "}
          <span className="font-extrabold text-red-500">*</span>
        </label>
        <select
          id="equipment_condition"
          name="equipment_condition"
          value={gymEquipment?.equipment_condition || ""}
          onChange={(e) => setGymEquipment(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        >
          <option value="">Select condition</option>
          <option value="new">New</option>
          <option value="like-new">Like New</option>
          <option value="used-good">Used — Good Condition</option>
          <option value="fair">Fair Condition</option>
          <option value="poor">Poor Condition</option>
        </select>
        <p className="text-xs font-medium text-gray-700">
          Please select the condition of the equipment
        </p>
      </div>
    </div>
  );
};

const EquipmentImageInput = () => {
  // state for image preview
  const [preview, setPreview] = useState(null);

  // state and setter from store (equipment slice)
  const gymEquipment = useStore((state) => state.gymEquipment);
  const setGymEquipment = useStore((state) => state.setGymEquipment);
  const setImage = useStore((state) => state.setImage);

  // set preview to default when user clear the form
  useEffect(() => {
    if (!gymEquipment) {
      setPreview(null);
    }
    return () => {};
  }, [gymEquipment]);

  // handle the setting of image
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  return (
    <>
      <div className="flex w-full flex-col gap-5">
        <div className="col-span-2 flex w-full flex-col gap-1">
          <label htmlFor="incident_description" className="text-sm font-medium">
            Equipment Description{" "}
            <span className="font-extrabold text-red-500">*</span>
          </label>
          <textarea
            id="equipment_description"
            name="equipment_description"
            placeholder="Enter equipment description"
            value={gymEquipment?.equipment_description || ""}
            onChange={(e) => setGymEquipment(e)}
            className="placeholder:text-a15fg-black focus:bg-white-50 h-36 w-full rounded-sm bg-gray-50 p-3 text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
          />
          <p className="text-xs font-medium text-gray-700">
            Please provide a detailed description of the equipment.
          </p>
        </div>
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="equipment_image" className="text-sm font-medium">
            Equipment Image{" "}
            <span className="font-extrabold text-red-500">*</span>
          </label>

          <input
            type="file"
            id="equipment_image"
            name="equipment_image"
            accept="image/*"
            onChange={(e) => handleImageChange(e)}
            className="h-10 w-full rounded-sm bg-gray-50 px-3 text-sm font-light ring-1 ring-gray-500 file:mt-2 file:mr-3 file:rounded-sm file:border-0 file:bg-gray-700 file:px-3 file:py-1 file:text-xs file:font-medium file:text-white hover:file:bg-gray-800 focus:outline-gray-700"
          />

          <p className="text-xs font-medium text-gray-700">
            Upload an image of the equipment (JPG, PNG).
          </p>
        </div>
      </div>
      <div className="flex h-70 min-w-70 items-center justify-center overflow-hidden rounded border border-dashed bg-gray-50">
        <img
          src={preview || noImage}
          alt="preview"
          className="h-full w-full object-cover"
        />
      </div>
    </>
  );
};

export { BasicInfoInputs, EquipmentImageInput };
