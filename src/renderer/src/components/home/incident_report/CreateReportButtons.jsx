// react hooks
import { useState, useEffect } from "react";
// store
import useStore from "../../../store/global";
// components
import { ActionBtn } from "../../ui/Buttons";
// react icons
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
// helpers
import {
  incidentDetailsValidation,
  peopleInvolvedValidation,
  medicalAttentionValidation,
} from "./validations/incident-report-validation";

const CreateReportButtons = ({ setPage, page }) => {
  // disable previous button
  const [isDisable, setDisable] = useState(false);

  // state and setter from store
  const incidentReport = useStore((state) => state.incidentReport);
  const setModal = useStore((state) => state.setModal);
  const setShowReportAgreement = useStore(
    (state) => state.setShowReportAgreement,
  );

  // disable previous button
  useEffect(() => {
    if (page === 1) {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [page]);

  // validate input before allowing next page
  const handleNextPage = () => {
    const message1 = incidentDetailsValidation(incidentReport);
    const message2 = peopleInvolvedValidation(incidentReport);
    const message3 = medicalAttentionValidation(incidentReport);

    switch (page) {
      case 1:
        if (!message1.success) {
          return setModal(message1);
        }
        break;
      case 2:
        if (!message2.success) {
          return setModal(message2);
        }
        break;
      case 3:
        if (!message3.success) {
          return setModal(message3);
        }
        break;
      default:
        break;
    }

    if (page < 3) {
      setPage((prev) => prev + 1);
    }

    if (page === 3) {
      setShowReportAgreement();
    }
  };

  return (
    <div className="mt flex justify-between">
      {/* previous button */}
      <ActionBtn
        onClick={() => setPage((prev) => prev - 1)}
        text={`Previous`}
        disabled={isDisable}
        className={`max-w-40 border ${isDisable ? "border-neutral-300 text-gray-300" : "text-a15fg-black border-neutral-500 hover:bg-gray-100"} `}
      >
        <MdKeyboardArrowLeft className="size-7" />
      </ActionBtn>

      {/* next button */}
      <ActionBtn
        text={page === 3 ? `Submit` : `Next`}
        onClick={() => handleNextPage()}
        className="bg-a15fg-black max-w-40 flex-row-reverse text-white hover:bg-black"
      >
        {page === 3 ? null : <MdKeyboardArrowRight className="size-7" />}
      </ActionBtn>
    </div>
  );
};

export default CreateReportButtons;
