// react hooks
import { useState } from "react";
// store
import useStore from "../../store/global";
// components
import AnimatedContent from "../AnimatedContent/AnimatedContent";
import Spinner from "./Spinner";
import { ActionBtn } from "./Buttons";
// react icons
import { AiOutlineExclamationCircle } from "react-icons/ai";
// image
import logo from "../../assets/imgs/A15FG_icon.png";
// helpers
import {
  showPlanName,
  showPlanPrice,
  showDiscountRate,
  showTotalPrice,
} from "../../utils/addingNewMember.utils";

const PaymentConfirmationButtons = ({ info }) => {
  // loading state
  const [loading, setLoading] = useState(false);

  // action from store
  const resetPaymentConfirmationModal = useStore(
    (state) => state.resetPaymentConfirmationModal,
  );

  return (
    <div>
      <div className="flex gap-2">
        <ActionBtn
          text="Cancel"
          onClick={() => resetPaymentConfirmationModal()}
          className="bg-red-500 text-white hover:bg-red-600"
        />
        <ActionBtn
          text={loading ? "" : "Confirm"}
          disabled={loading}
          onClick={() => info.action()}
          className="bg-a15fg-black text-white hover:bg-black"
        >
          {loading && <Spinner className="fill-a15fg-yellow size-6" />}
        </ActionBtn>
      </div>
    </div>
  );
};

const PaymentConfirmation = ({ info }) => {
  const memberships = useStore((state) => state.memberships);
  const id = info.plan;

  // utility function that helps to display important information during payment confirmation
  const planName = showPlanName(id, memberships);
  const planPrice = showPlanPrice(id, memberships);
  const discount = showDiscountRate(info, memberships);
  const totalPrice = showTotalPrice(info, memberships);

  return (
    <div className="fixed top-0 left-0 z-50 flex h-full w-full items-center justify-center bg-black/40 p-15">
      <div className="w-full max-w-100">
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
          <form className="flex min-h-20 w-100 flex-col gap-5 rounded-sm bg-white p-5">
            <div>
              {/* a15fg header */}
              <div className="bg-a15fg-black flex items-center justify-center rounded-sm p-2">
                <img
                  src={logo}
                  alt="Area 15 Fitness Gym Logo"
                  className="size-18"
                />
                <div className="">
                  <h1 className="decoration-a15fg-yellow text-2xl font-semibold tracking-widest text-white underline underline-offset-6">
                    AREA 15
                  </h1>
                  <p className="text-lg font-light text-white">FITNESS GYM</p>
                </div>
              </div>
            </div>
            <div className="flex rounded-sm border-1 border-yellow-600 bg-yellow-100">
              <div className="p-3">
                <div className="flex items-center gap-1 text-yellow-700">
                  <AiOutlineExclamationCircle />
                  <h2 className="font-medium">Important Notice</h2>
                </div>
                <p className="text-justify text-xs text-yellow-700">
                  Please ensure you have received the exact cash amount before
                  confirming this payment. This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="p-5">
              <div className="flex flex-col gap-2 border-b-2 pb-2 text-gray-500">
                <div className="flex justify-between text-sm">
                  <p>Membership Plan:</p>
                  <p>{planName}</p>
                </div>
                <div className="flex justify-between text-sm">
                  <p>Price:</p>
                  <p>
                    ₱{" "}
                    {planPrice.toLocaleString("en-PH", {
                      minimumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <div className="flex justify-between text-sm">
                  <p>Discount Rate({discount.percentage}%):</p>
                  <p>
                    - ₱{" "}
                    {discount.subtractedAmount.toLocaleString("en-PH", {
                      minimumFractionDigits: 2,
                    })}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="mt-2 flex justify-between text-lg font-medium">
                  <p>Total:</p>
                  <p>
                    ₱{" "}
                    {totalPrice.toLocaleString("en-PH", {
                      minimumFractionDigits: 2,
                    })}
                  </p>
                </div>
              </div>
            </div>
            <PaymentConfirmationButtons info={info} />
          </form>
        </AnimatedContent>
      </div>
    </div>
  );
};
export default PaymentConfirmation;
