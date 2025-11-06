// store
import useStore from "../../../store/global";
// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import {
  PopupViewHeader,
  InfoCardContainer,
  MedicalAttention,
  DescriptionContainer,
  PeopleInvolved,
  IncidentReportControls,
  UnauthorizedAccess,
} from "./PopupViewComponents";
// react icon
import { MdClose } from "react-icons/md";

const CloseButton = () => {
  const clearIncidentReportInfo = useStore(
    (state) => state.clearIncidentReportInfo,
  );

  return (
    <div className="mt-1">
      <div className="flex justify-end">
        <div className="flex h-full justify-end">
          <button
            type="button"
            title="close"
            onClick={clearIncidentReportInfo}
            className="cursor-pointer rounded-sm border border-gray-300 bg-gray-100 p-1 transition-colors duration-300 ease-in-out hover:border-red-400 hover:bg-red-100"
          >
            <MdClose className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

const PopupIncidentReportView = ({ info }) => {
  const user = useStore((state) => state.user);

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
            <div className="flex flex-col gap-5">
              <PopupViewHeader info={info} />
              <InfoCardContainer info={info} />
              <MedicalAttention info={info} />
              <DescriptionContainer info={info} />
              <div className="flex justify-between">
                <PeopleInvolved info={info} />
                {user.role === "Admin" ? (
                  <IncidentReportControls info={info} />
                ) : (
                  <UnauthorizedAccess />
                )}
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default PopupIncidentReportView;
