// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import {
  ProductBasicInfo,
  CategoryAndDescription,
  ProductImage,
} from "./AddProductsComponents";
import { ActionBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
// react icons
import { RiAddBoxFill } from "react-icons/ri";
// helper
import addProductValidation from "./validations/add-product";
// services
import { addProduct } from "../../../services/product";

const AddProductsHeader = () => {
  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <RiAddBoxFill className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">Add Products</h2>
          <p className="text-xs text-gray-600">
            Add products - Fill in the details below to add new product.
          </p>
        </div>
      </div>
    </div>
  );
};

// adding new products buttons
const AddProductControlButtons = ({ loading }) => {
  // setter from store (product slice)
  const clearProduct = useStore((state) => state.clearProduct);

  return (
    <div className="mt-10 flex items-center justify-end">
      <div className="flex w-100 gap-3">
        <ActionBtn
          text="Clear"
          onClick={clearProduct}
          className="bg-red-500 text-sm text-white hover:bg-red-600"
        />
        <ActionBtn
          text={loading ? "" : "Add"}
          type="submit"
          disabled={loading}
          className="bg-a15fg-black text-sm text-white"
        >
          {loading && <Spinner className="fill-a15fg-yellow size-7" />}
        </ActionBtn>
      </div>
    </div>
  );
};

const AddProductsForm = () => {
  // loading state
  const [loading, setLoading] = useState(false);

  // state and setter from store (product slice)
  const product = useStore((state) => state.product);
  const setModal = useStore((state) => state.setModal);
  const clearProduct = useStore((state) => state.clearProduct);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );

  // add product function handler
  const addProductHandler = async (e) => {
    e.preventDefault();
    const message = addProductValidation(product);
    if (!message.success) return setModal(message);

    try {
      setLoading(true);
      const response = await addProduct(product);

      if (!response.success) {
        const error = new Error(response.message);
        throw error;
      }
      setModal(response);
      clearProduct();
      setProductFetchTrigger();
    } catch (error) {
      setModal({ header: "Error!", message: error.message, success: false });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 p-3">
      <AddProductsHeader />
      <form onSubmit={(e) => addProductHandler(e)}>
        <div className="bo flex gap-5">
          <ProductBasicInfo />
          <CategoryAndDescription />
          <ProductImage />
        </div>
        <AddProductControlButtons loading={loading} />
      </form>
    </div>
  );
};

const AddProducts = () => {
  return (
    <section className="flex h-full w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <AddProductsForm />
    </section>
  );
};

export default AddProducts;
