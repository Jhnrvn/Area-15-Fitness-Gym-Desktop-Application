// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import { ActionBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
// react icons
import { AiOutlineExclamationCircle } from "react-icons/ai";
// image
import logo from "../../../assets/imgs/A15FG_icon.png";
// services
import { buyGymProduct } from "../../../services/product";

const TransactionDetails = ({ info }) => {
  // state from store
  const productsList = useStore((state) => state.productsList);
  const { product_id, quantity, buyer_id, payment_method } = info;

  const product = productsList.products.find((item) => {
    return item._id === product_id;
  });

  return (
    <div className="flex flex-col gap-2 rounded-sm border border-gray-300 bg-gray-100 p-3">
      <h3 className="text-sm">Payment Details</h3>
      <div className="flex flex-col gap-1">
        <div className="flex justify-between">
          <p className="text-xs">Product Name:</p>
          <p className="w-40 truncate text-end text-xs">
            {product.product_name}
          </p>
        </div>
        <div className="flex justify-between">
          <p className="text-xs">Quantity:</p>
          <p className="text-xs">{quantity}</p>
        </div>
        <div className="flex justify-between">
          <p className="text-xs">Price:</p>
          <p className="text-xs">
            ₱{" "}
            {product.product_price.toLocaleString("en-PH", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>
        <div className="flex justify-between">
          <p className="text-xs">Total Price ({quantity}):</p>
          <p className="text-xs">
            ₱{" "}
            {(product.product_price * quantity).toLocaleString("en-PH", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>
        <div className="flex justify-between">
          <p className="text-xs">Mode of Payment:</p>
          <p className="text-xs">{payment_method}</p>
        </div>
      </div>
      <hr />
      <div className="flex justify-between">
        <p className="text-xs font-semibold">Total Amount:</p>
        <p className="font-medium">
          ₱{" "}
          {(product.product_price * quantity).toLocaleString("en-PH", {
            minimumFractionDigits: 2,
          })}
        </p>
      </div>
    </div>
  );
};

const ConfirmTransaction = ({ info }) => {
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
          <div className="flex min-h-20 w-100 flex-col gap-3 rounded-md bg-white p-5">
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
            <TransactionDetails info={info} />
            <PaymentConfirmationButtons />
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

const PaymentConfirmationButtons = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  // action from store (product slice)
  const setModal = useStore((state) => state.setModal);
  const buyProduct = useStore((state) => state.buyProduct);
  const closeSellProduct = useStore((state) => state.closeSellProduct);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );
  const closeTransactionDetails = useStore(
    (state) => state.closeTransactionDetails,
  );

  const buyProductHandler = async () => {
    try {
      setLoading(true);
      const res = await buyGymProduct(buyProduct);
      if (!res.success) {
        const error = new Error(res.message);
        throw error;
      }
      setModal(res);
      closeTransactionDetails();
      setProductFetchTrigger();
      closeSellProduct();
    } catch (error) {
      return setModal({
        header: "Error! ",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex gap-2">
        <ActionBtn
          text="Cancel"
          onClick={closeTransactionDetails}
          className="bg-red-500 text-sm text-white hover:bg-red-600"
        />
        <ActionBtn
          text={false ? "" : "Confirm"}
          disabled={loading}
          onClick={buyProductHandler}
          className="bg-a15fg-black text-sm text-white hover:bg-black"
        >
          {loading && <Spinner className="fill-a15fg-yellow size-7" />}
        </ActionBtn>
      </div>
    </div>
  );
};

export default ConfirmTransaction;
