// react hooks
import { useState } from "react";
// store
import useStore from "../../store/global";
// components
import AnimatedContent from "../AnimatedContent/AnimatedContent";
import {
  TermsAndConditionsHeader,
  TermsAndConditionsContainer,
  RegisterAgreementCheckbox,
  TermsAndConditionsBtns,
} from "./TermsAndConditionsComponents";
// react icons
import { PiNoteFill } from "react-icons/pi";

const TermsAndConditions = () => {
  const [isAgree, setIsAgree] = useState({
    isAgree: false,
  });

  const isAgreeHandler = (e) => {
    const { checked } = e.target;
    setIsAgree({ isAgree: checked });
    console.log(isAgree)
  };

  return (
    <div className="fixed top-0 left-0 z-30 flex h-full w-full items-center justify-center bg-black/40 p-15">
      <div className="w-full max-w-150">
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
          <div className="flex min-h-20 w-150 flex-col gap-3 rounded-sm bg-white p-5">
            {true ? (
              <div className="flex items-center gap-3">
                <PiNoteFill className="size-8 text-emerald-600" />
                <h1 className="text-lg font-medium">Terms and Conditions</h1>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <FaUserCog className="size-6 text-emerald-600" />
                <h1 className="text-lg font-medium">Grant Access to Staff</h1>
              </div>
            )}
            <TermsAndConditionsHeader />
            <TermsAndConditionsContainer />
            <RegisterAgreementCheckbox setIsAgree={isAgreeHandler} />
            <TermsAndConditionsBtns isAgree={isAgree.isAgree} />
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
};

export default TermsAndConditions;
