import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import { ActionBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
import {
  ProductImage,
  ProductInfo,
  RestockHeader,
  RestockProduct,
  ModifyHeader,
  ModifyStock,
} from "./productDetailsComponents";
import EditProduct from "./EditProduct";
// react icon
import { MdClose } from "react-icons/md";
// validations
import restockingValidation from "./validations/restocking-products";
// services
import { restockProducts, modifyStocks } from "../../../services/product";

const CloseButton = () => {
  // setter from store (product slice)
  const closeProductDetails = useStore((state) => state.closeProductDetails);

  return (
    <div className="mt-1">
      <div className="flex justify-end">
        <div className="flex h-full justify-end">
          <button
            type="button"
            title="close"
            onClick={closeProductDetails}
            className="cursor-pointer rounded-sm border border-gray-300 bg-gray-100 p-1 transition-colors duration-300 ease-in-out hover:border-red-400 hover:bg-red-100"
          >
            <MdClose className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

const RestockProductBtn = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  // state and action from store
  const restockProduct = useStore((state) => state.restockProduct);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const closeProductDetails = useStore((state) => state.closeProductDetails);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );

  const restockProductHandler = async () => {
    try {
      setLoading(true);
      const res = await restockProducts(restockProduct);
      if (!res.success) {
        const error = new Error(res.message);
        throw error;
      }
      setModal(res);
      setProductFetchTrigger();
      closeProductDetails();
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

  const restockProductPrompt = () => {
    const message = restockingValidation(restockProduct);
    if (!message.success) return setModal(message);

    setModal({
      header: "Restock Product",
      message: "Are you sure you want to restock this product? ",
      success: false,
    });
    setModalAction(() => restockProductHandler());
  };

  return (
    <div className="flex max-w-100 min-w-100 flex-col gap-5">
      <RestockHeader />
      <RestockProduct />
      <div className="flex justify-end">
        <ActionBtn
          text={loading ? "" : "Confirm"}
          disabled={loading}
          onClick={restockProductPrompt}
          className="bg-a15fg-yellow hover:bg-a15fg-yellow-dark max-w-20 text-sm"
        >
          {loading && <Spinner className="size-6 fill-white" />}
        </ActionBtn>
      </div>
    </div>
  );
};

const ModifyStocksBtn = () => {
  const [loading, setLoading] = useState(false);

  // state and action from store
  const user = useStore((state) => state.user);
  const modifiedStocks = useStore((state) => state.modifiedStocks);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const closeProductDetails = useStore((state) => state.closeProductDetails);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );

  const modifyProductStocksHandler = async () => {
    try {
      setLoading(true);
      const res = await modifyStocks(modifiedStocks);
      if (!res.success) {
        const error = new Error(res.message);
        throw error;
      }
      setModal(res);
      setProductFetchTrigger();
      closeProductDetails();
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

  const modifyProductStocksPrompt = () => {
    setModal({
      header: "Confirm",
      message: "Are you sure you want to modify the stocks of this product? ",
      success: false,
    });
    setModalAction(() => modifyProductStocksHandler());
  };

  return (
    <div className="flex max-w-100 min-w-100 flex-col gap-5">
      <ModifyHeader />
      <ModifyStock />
      <div className="flex justify-end">
        <ActionBtn
          text={loading ? "" : "Confirm"}
          disabled={loading}
          onClick={modifyProductStocksPrompt}
          className="bg-a15fg-yellow hover:bg-a15fg-yellow-dark max-w-20 text-sm"
        >
          {loading && <Spinner className="size-6 fill-white" />}
        </ActionBtn>
      </div>
    </div>
  );
};

const ProductStockRestrictionHeader = () => {
  return (
    <div className="max-w-100 min-w-100 rounded-md border border-yellow-400 bg-yellow-100 p-3 text-xs text-yellow-700">
      Only <strong>administrators</strong> are authorized to restock or modify
      the current stock levels of products. Please contact an admin for
      inventory updates or adjustments.
    </div>
  );
};

const ProductDetails = ({ data }) => {
  // state and action from store
  const user = useStore((state) => state.user);
  const editProductForm = useStore((state) => state.editProductForm);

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
            <div className="flex h-full max-h-[calc(100vh-150px)] gap-5 overflow-hidden">
              {editProductForm ? (
                <div className="scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 flex-1 overflow-y-auto rounded-md border border-gray-200 bg-white p-4 shadow-sm">
                  <EditProduct />
                </div>
              ) : (
                <div className="flex w-full flex-col gap-5">
                  <ProductImage image={data.product_image} id={data._id} />
                  <ProductInfo info={data} />
                </div>
              )}

              <div className="flex flex-col gap-10">
                {user.role === "Admin" ? (
                  <>
                    <RestockProductBtn />
                    <ModifyStocksBtn />
                  </>
                ) : (
                  <ProductStockRestrictionHeader />
                )}
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default ProductDetails;
