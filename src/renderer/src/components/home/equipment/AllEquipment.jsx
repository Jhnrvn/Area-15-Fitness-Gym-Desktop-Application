// store
import useStore from "../../../store/global";
// component
import NothingToDisplay from "../../../pages/NothingToDisplay";
import { RefreshBtn } from "../../ui/Buttons";
import SearchEquipment from "./SearchEquipment";
import EquipmentCard from "./EquipmentCard";
// react icons
import { PiBarbellFill } from "react-icons/pi";

const EquipmentListHeader = () => {
  // action from store
  const setEquipmentFetchTrigger = useStore(
    (state) => state.setEquipmentFetchTrigger,
  );

  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <PiBarbellFill className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">All Gym Equipment</h2>
          <p className="text-xs text-gray-600">list of gym equipment</p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <SearchEquipment />
        <RefreshBtn
          className="hover:bg-gray-200"
          onClick={setEquipmentFetchTrigger}
        />
      </div>
    </div>
  );
};

const EquipmentList = () => {
  const equipmentList = useStore((state) => state.equipmentList);
  console.log(equipmentList);
  if (!equipmentList) return null;

  const len = equipmentList.length;

  return (
    <div className="flex flex-col gap-3 p-3">
      <EquipmentListHeader />
      <div className="grid grid-cols-4 gap-5 xl:grid-cols-6">
        {len > 0
          ? equipmentList.map((equipment, index) => (
              <EquipmentCard equipment={equipment} key={index} />
            ))
          : null}
      </div>
      {len > 0 ? null : (
        <NothingToDisplay
          text="No Equipment to display"
          subtext="Add Equipment"
        />
      )}
    </div>
  );
};

const AllEquipment = () => {
  return (
    <section className="flex h-full min-h-150 w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <EquipmentList />
    </section>
  );
};

export default AllEquipment;
