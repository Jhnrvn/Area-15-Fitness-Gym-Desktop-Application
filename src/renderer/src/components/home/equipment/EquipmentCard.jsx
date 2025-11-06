// store
import useStore from "../../../store/global";

const EquipmentCard = ({ equipment }) => {
  // action from store (equipment slice)
  const setEquipmentInfo = useStore((state) => state.setEquipmentInfo);

  return (
    <div className="flex h-80 flex-col overflow-hidden rounded-md border border-gray-300 shadow-sm">
      <div className="h-40">
        <img
          src={equipment.equipment_image}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-col gap-2">
          <h1 className="truncate">{equipment.equipment_name}</h1>
          <p className="line-clamp-3 text-xs text-gray-500">
            {equipment.equipment_description}
          </p>
        </div>
        <div className="mt-auto flex">
          <button
            type="button"
            onClick={() => setEquipmentInfo(equipment)}
            className="bg-a15fg-black hover:text-a15fg-yellow w-full cursor-pointer rounded-sm px-3 py-1 text-sm text-white transition-colors duration-300 ease-in-out hover:bg-black"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquipmentCard;
