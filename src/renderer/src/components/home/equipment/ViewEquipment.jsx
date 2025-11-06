// store
import useStore from "../../../store/global";
// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import {
  EquipmentImage,
  EquipmentDetails,
  EditButton,
} from "./ViewEquipmentComponents";
import EditEquipmentForm from "./EditEquipmentForm";
// react icon
import { MdClose } from "react-icons/md";

const CloseButton = () => {
  // action from store (equipment slice)
  const closeEquipmentInfo = useStore((state) => state.closeEquipmentInfo);

  return (
    <div className="mt-1">
      <div className="flex justify-end">
        <div className="flex h-full justify-end">
          <button
            type="button"
            title="close"
            onClick={closeEquipmentInfo}
            className="cursor-pointer rounded-sm border border-gray-300 bg-gray-100 p-1 transition-colors duration-300 ease-in-out hover:border-red-400 hover:bg-red-100"
          >
            <MdClose className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ViewEquipment = ({ info }) => {
  const editEquipmentForm = useStore((state) => state.editEquipmentForm);

  return (
    <section className="fixed top-0 left-0 z-40 flex h-full w-full items-center justify-center bg-black/40">
      <div className="w-full max-w-240">
        <AnimatedContent
          distance={0}
          direction="vertical"
          reverse={true}
          duration={0.3}
          ease="power3.out"
          initialOpacity={0.1}
          animateOpacity
          scale={1.1}
          threshold={0.3}
          delay={0}
        >
          <div className="flex h-160 w-240 flex-col gap-3 rounded-md bg-white p-5">
            <CloseButton />
            {editEquipmentForm ? (
              <EditEquipmentForm />
            ) : (
              <div className="flex gap-3">
                <EquipmentImage image={info.equipment_image} />
                <div className="flex w-full flex-col gap-5">
                  <EquipmentDetails info={info} />
                  <EditButton info={info} />
                </div>
              </div>
            )}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default ViewEquipment;
