// store
import useStore from "../../../store/global";
// components
import { ActionBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import {
  ProductImage,
  ProductDetails,
  SellingGuide,
  QuantityAndBuyer,
  PaymentMethod,
} from "../../home/products/SellProductsComponents";
// react icon
import { MdClose } from "react-icons/md";
// helper
import transactionValidation from "./validations/buying-products";

const CloseButton = () => {
  // setter from store (product slice)
  const closeSellProduct = useStore((state) => state.closeSellProduct);

  return (
    <div className="mt-1">
      <div className="flex justify-end">
        <div className="flex h-full justify-end">
          <button
            type="button"
            title="close"
            onClick={closeSellProduct}
            className="cursor-pointer rounded-sm border border-gray-300 bg-gray-100 p-1 transition-colors duration-300 ease-in-out hover:border-red-400 hover:bg-red-100"
          >
            <MdClose className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

const SellProduct = ({ data }) => {
  // state from store (product slice)
  const buyProduct = useStore((state) => state.buyProduct);
  const setModal = useStore((state) => state.setModal);
  const setTransactionDetails = useStore(
    (state) => state.setTransactionDetails,
  );

  // function that handles the submit of the buy product form
  const buyProductFormsSubmitHandler = (e) => {
    e.preventDefault();
    const message = transactionValidation(buyProduct);
    if (!message.success) return setModal(message);

    setTransactionDetails(buyProduct);
  };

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
            <div className="flex w-full gap-5">
              <fieldset className="h-full">
                <ProductImage image={data.product_image} />
              </fieldset>
              <fieldset>
                <form
                  onSubmit={buyProductFormsSubmitHandler}
                  className="flex w-full flex-col gap-5"
                >
                  <ProductDetails data={data} />
                  <div className="flex flex-col gap-5">
                    <SellingGuide />
                    <QuantityAndBuyer data={data} />
                    <PaymentMethod />
                  </div>
                  <BuyButton />
                </form>
              </fieldset>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

const BuyButton = () => {
  return (
    <div className="flex justify-end">
      <ActionBtn
        type="submit"
        text={false ? "" : "Proceed"}
        disabled={false}
        className="bg-a15fg-yellow text-a15fg-black hover:bg-a15fg-yellow-dark"
      >
        {false && <Spinner className="fill-a15fg-black size-7" />}
      </ActionBtn>
    </div>
  );
};

export default SellProduct;
