// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import Spinner from "../../ui/Spinner";
// react icons
import { CgMathMinus } from "react-icons/cg";
import { FiEdit } from "react-icons/fi";
import { MdDeleteForever } from "react-icons/md";
import { CgMathPlus } from "react-icons/cg";
// services
import { deleteProduct } from "../../../services/product";

const ProductImage = ({ image, id }) => {
  // loading state
  const [loading, setLoading] = useState(false);

  //state and action from store
  const user = useStore((state) => state.user);
  const productDetails = useStore((state) => state.productDetails);
  const showEditProductForm = useStore((state) => state.showEditProductForm);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );
  const closeProductDetails = useStore((state) => state.closeProductDetails);

  const deleteProductHandler = async () => {
    try {
      setLoading(true);
      const res = await deleteProduct(id);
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

  const deleteProductPrompt = () => {
    setModal({
      header: "Delete Product",
      message: "Are you sure you want to delete this product?",
      success: false,
    });
    setModalAction(() => deleteProductHandler());
  };

  return (
    <div className="flex gap-5">
      {/* Image preview box */}
      <div className="flex h-70 w-70 items-center justify-center overflow-hidden rounded-md border border-gray-300 bg-gray-50">
        <img src={image} alt="Product" className="h-full w-full object-cover" />
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-2">
        {user.role === "Admin" ? (
          <>
            <button
              title="Edit product"
              type="button"
              onClick={() => showEditProductForm(productDetails)}
              className="w-fit cursor-pointer rounded-sm bg-gray-200 p-2 text-gray-700 transition-colors duration-300 hover:bg-gray-300"
            >
              <FiEdit className="size-5" />
            </button>

            <button
              title="delete product"
              type="button"
              disabled={loading}
              onClick={deleteProductPrompt}
              className="w-fit cursor-pointer rounded-sm bg-red-600 p-2 text-white transition-colors duration-300 hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-700"
            >
              {loading ? (
                <Spinner className="size-5 fill-white" />
              ) : (
                <MdDeleteForever className="size-5" />
              )}
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
};

const ProductInfo = ({ info }) => {
  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="line-clamp-1 text-2xl">{info.product_name}</h1>
        <p className="bg-a15fg-yellow w-fit rounded-full px-3 py-1 text-xs font-medium">
          {info.product_category}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <h2 className="text-lg">Price: ₱ {info.product_price.toFixed(2)} </h2>
        <p>|</p>
        <div className="flex items-center justify-center gap-2 py-1 text-xs font-medium text-gray-700">
          <p>Stocks Available: {info.product_stocks}</p>
        </div>
      </div>
      <div>
        <h2 className="mb-1 text-sm font-medium">Description:</h2>
        <div className="overflow-hidden rounded-md bg-gray-100 p-3">
          <p className="line-clamp-4 text-xs">{info.product_description}</p>
        </div>
      </div>
    </div>
  );
};

const RestockHeader = () => {
  return (
    <div className="mb-2 w-full rounded-xs border border-green-200 bg-green-100 p-3">
      <h2 className="font-semibold text-green-700">Restock Product</h2>
      <p className="text-xs text-green-700 xl:line-clamp-1">
        Increase the available stock count for selected products.
      </p>
    </div>
  );
};

const RestockProduct = () => {
  // state and action from store
  const user = useStore((state) => state.user);
  const restockProduct = useStore((state) => state.restockProduct);
  const setRestockQuantity = useStore((state) => state.setRestockQuantity);
  const incrementRestockQuantity = useStore(
    (state) => state.incrementRestockQuantity,
  );
  const decrementRestockQuantity = useStore(
    (state) => state.decrementRestockQuantity,
  );

  const decrementHandler = () => {
    if (restockProduct.quantity > 0) {
      decrementRestockQuantity();
    }
  };

  const handleChange = (e) => {
    const onlyNum = e.target.value.replace(/[^0-9]/g, "");
    setRestockQuantity(Number(onlyNum));
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="text-xs text-gray-600">Quantity to Add</h2>
        <div className="flex">
          <button
            type="button"
            onClick={decrementHandler}
            className="bg-a15fg-black hover:text-a15fg-yellow flex h-10 w-15 cursor-pointer items-center justify-center rounded-l-sm text-white transition-colors duration-300 ease-in-out"
          >
            <CgMathMinus className="size-5" />
          </button>
          <input
            type="text"
            value={restockProduct.quantity}
            onChange={(e) => handleChange(e)}
            className="h-10 w-full border-y border-gray-400 text-center outline-0"
          />
          <button
            type="button"
            onClick={incrementRestockQuantity}
            className="bg-a15fg-black hover:text-a15fg-yellow flex h-10 w-15 cursor-pointer items-center justify-center rounded-r-sm text-white transition-colors duration-300 ease-in-out"
          >
            <CgMathPlus className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ModifyHeader = () => {
  return (
    <div className="mb-2 w-full rounded-xs border border-yellow-200 bg-yellow-100 p-3">
      <h2 className="font-semibold text-yellow-700">Modify Current Stock</h2>
      <p className="text-xs text-yellow-700 xl:line-clamp-1">
        Adjust the existing stock quantity for this product.
      </p>
    </div>
  );
};

const ModifyStock = () => {
  const modifiedStocks = useStore((state) => state.modifiedStocks);
  const setModifiedStocks = useStore((state) => state.setModifiedStocks);
  const incrementModifiedStocks = useStore(
    (state) => state.incrementModifiedStocks,
  );
  const decrementModifiedStocks = useStore(
    (state) => state.decrementModifiedStocks,
  );

  const decrementHandler = () => {
    if (modifiedStocks.quantity > 0) {
      decrementModifiedStocks();
    }
  };

  const handleChange = (e) => {
    const onlyNum = e.target.value.replace(/[^0-9]/g, "");
    setModifiedStocks(Number(onlyNum));
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="text-xs text-gray-600">Current Stock</h2>
        <div className="flex">
          <button
            type="button"
            onClick={decrementHandler}
            className="bg-a15fg-black hover:text-a15fg-yellow flex h-10 w-15 cursor-pointer items-center justify-center rounded-l-sm text-white transition-colors duration-300 ease-in-out"
          >
            <CgMathMinus className="size-5" />
          </button>

          <input
            type="text"
            value={modifiedStocks.quantity}
            onChange={handleChange}
            className="h-10 w-full border-y border-gray-400 text-center outline-0"
          />

          <button
            type="button"
            onClick={incrementModifiedStocks}
            className="bg-a15fg-black hover:text-a15fg-yellow flex h-10 w-15 cursor-pointer items-center justify-center rounded-r-sm text-white transition-colors duration-300 ease-in-out"
          >
            <CgMathPlus className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export {
  ProductImage,
  ProductInfo,
  RestockHeader,
  RestockProduct,
  ModifyHeader,
  ModifyStock,
};
