//store
import useStore from "../../../store/global";
// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
// react icons
import { MdClose } from "react-icons/md";

const CloseButton = () => {
  const resetReadNotification = useStore(
    (state) => state.resetReadNotification,
  );

  return (
    <div className="mt-1">
      <div className="flex justify-end">
        <div className="flex h-full justify-end">
          <button
            type="button"
            title="close"
            onClick={resetReadNotification}
            className="cursor-pointer rounded-sm border border-gray-300 bg-gray-100 p-1 transition-colors duration-300 ease-in-out hover:border-red-400 hover:bg-red-100"
          >
            <MdClose className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ViewNotification = ({ notification }) => {
  const { title, message, details = {} } = notification;

  return (
    <section className="fixed top-0 left-0 z-40 flex h-full w-full items-center justify-center bg-black/40">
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
          <div className="flex h-120 w-100 flex-col gap-3 rounded-md bg-white p-5 shadow-lg">
            <CloseButton />
            <div className="flex flex-col gap-5">
              {/* Header */}
              <div>
                <p className="text-base font-semibold text-gray-800">{title}</p>
                <p className="text-sm text-gray-600">{message}</p>
              </div>

              {/* Render details if available */}
              {details && Object.keys(details).length > 0 && (
                <div className="rounded-md bg-gray-50 p-3 text-sm">
                  {details.product_name && (
                    <p>
                      <span className="font-medium text-gray-700">
                        Product Name:
                      </span>{" "}
                      {details.product_name}
                    </p>
                  )}
                  {details.quantity && (
                    <p>
                      <span className="font-medium text-gray-700">
                        Quantity:
                      </span>{" "}
                      {details.quantity}
                    </p>
                  )}
                  {details.total_amount && (
                    <p>
                      <span className="font-medium text-gray-700">
                        Total Amount:
                      </span>{" "}
                      ₱ {details.total_amount.toLocaleString()}
                    </p>
                  )}
                  {details.payment_method && (
                    <p>
                      <span className="font-medium text-gray-700">
                        Payment Method:
                      </span>{" "}
                      {details.payment_method}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default ViewNotification;
