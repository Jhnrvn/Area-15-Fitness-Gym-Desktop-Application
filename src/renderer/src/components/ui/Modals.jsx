// store
import useStore from "../../store/global";
// components
import AnimatedContent from "../AnimatedContent/AnimatedContent";
import { ActionBtn, ModalBtn } from "./Buttons";
// react icons
import { MdCheckCircle, MdWarning, MdError } from "react-icons/md";
// img
import logo from "../../assets/imgs/A15FG_icon.png";
// helpers
import {
  showPlanName,
  showPlanPrice,
  showDiscountRate,
  showTotalPrice,
} from "../../utils/addingNewMember.utils";

const Modal = ({ message }) => {
  const hideModal = useStore((state) => state.hideModal);
  const hideAuthModal = useStore((state) => state.hideAuthModal);
  const modalAction = useStore((state) => state.modalAction);

  // function that closes the modal
  const handleCancel = () => {
    hideModal();
    hideAuthModal();
  };

  // function that handles the modal action
  const handleConfirm = async () => {
    hideModal();
    if (modalAction) {
      try {
        await Promise.resolve(modalAction());
        return;
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <div className="fixed top-0 left-0 z-60 flex h-full w-full items-center justify-center bg-black/40 p-15">
      <div className="w-full max-w-90">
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
          <div className="bg-a15fg-black flex min-h-50 w-full flex-col items-center justify-center gap-4 rounded-t-sm p-5 text-white">
            {message.success ? (
              <MdCheckCircle className="text-5xl text-green-500" />
            ) : (
              <MdError className="text-5xl text-red-500" />
            )}
            <div className="flex flex-col justify-center gap-3">
              <h2 className="text-center text-xl">{message.header}</h2>
              <hr className="border-a15fg-yellow-dark w-full border" />
              <p className="text-center text-sm">{message.message}</p>
            </div>
          </div>
          <div className="flex h-15 w-full items-center justify-center gap-5 rounded-b-sm bg-white text-center">
            <ModalBtn
              text={modalAction ? "cancel" : "Close"}
              className={
                modalAction
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-gray-200 hover:bg-gray-300"
              }
              onClick={() => handleCancel()}
            />
            {modalAction && (
              <ModalBtn
                text="Confirm"
                className="bg-gray-200 hover:bg-gray-300"
                onClick={() => handleConfirm()}
              />
            )}
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
};

const ConfirmationModal = ({ message }) => {
  // store
  const closeConfirmModal = useStore((state) => state.closeConfirmModal);

  return (
    <div className="fixed top-0 left-0 z-50 flex h-full w-full items-center justify-center bg-black/40 p-15">
      <div className="w-full max-w-90">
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
          <div className="bg-a15fg-black flex min-h-50 w-full flex-col items-center justify-center gap-4 rounded-t-sm p-5 text-white">
            <MdWarning className="text-5xl text-yellow-500" />
            <div className="flex flex-col justify-center gap-3">
              <h2 className="text-center text-xl">{message?.header}</h2>
              <hr className="border-a15fg-yellow-dark w-full border" />
              <p className="text-center text-sm">{message?.message}</p>
            </div>
          </div>
          <div className="flex h-15 w-full items-center justify-center gap-5 rounded-b-sm bg-white text-center">
            <ModalBtn
              text="Cancel"
              onClick={() => closeConfirmModal()}
              className="bg-red-500 text-white hover:bg-red-600"
            />

            <ModalBtn
              text="Ok"
              onClick={() => message?.action()}
              className="bg-gray-200 hover:bg-gray-300"
            />
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
};

// [ ] todo: implement renewal payment confirmation modal

const PaymentConfirmationButtons = ({ info }) => {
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
          text={false ? "" : "Confirm"}
          // disabled={loading}
          onClick={() => info.action()}
          className="bg-a15fg-black text-white hover:bg-black"
        >
          {/* {loading && <Spinner className="fill-a15fg-yellow size-7" />} */}
        </ActionBtn>
      </div>
    </div>
  );
};

// [ ] polish the helpers for this function
const PaymentConfirmationModal = ({ info }) => {
  const memberships = useStore((state) => state.memberships);
  const id = info.plan;

  // utility function that helps to display important information during payment  confirmation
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
            <div className="border-a15fg-yellow flex rounded-sm border bg-yellow-100">
              <div className="p-5">
                <h2 className="font-medium text-yellow-700">
                  Important Notice
                </h2>
                <p className="text-xs text-yellow-700">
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
                  <p>{planPrice}</p>
                </div>
                <div className="flex justify-between text-sm">
                  <p>Discount Rate({discount.percentage}%):</p>
                  <p>-{discount.subtractedAmount}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="mt-2 flex justify-between text-lg font-medium">
                  <p>Total:</p>
                  <p>₱ {totalPrice}</p>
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

export { Modal, ConfirmationModal, PaymentConfirmationModal };
