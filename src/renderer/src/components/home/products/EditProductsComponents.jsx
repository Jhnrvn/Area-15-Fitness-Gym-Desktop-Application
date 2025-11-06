// react hooks
import { useState } from "react";
// store
import useStore from "../../../store/global";
// components
import Spinner from "../../ui/Spinner";
// image
import noImage from "../../../assets/imgs/preview_placeholder.svg";
// validation
import editProductValidation from "./validations/edit-product";
// services
import { updateProducts } from "../../../services/product";

const EditProductHeader = () => {
  return (
    <div className="mb-2 w-full rounded-xs border border-blue-200 bg-blue-100 p-3">
      <h2 className="font-semibold text-blue-700">Edit Product Details</h2>
      <p className="text-xs text-blue-700 xl:line-clamp-1">
        Update the product name, description, price, category, or image.
      </p>
    </div>
  );
};

const EditProductBasicInfo = () => {
  const editProductForm = useStore((state) => state.editProductForm);
  const setEditProductForm = useStore((state) => state.setEditProductForm);

  return (
    <div className="flex w-full flex-col gap-5">
      {/* Product Name */}
      <div className="flex flex-col gap-1">
        <label htmlFor="product_name" className="text-sm font-medium">
          Product Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="product_name"
          name="product_name"
          placeholder="e.g. Whey Protein"
          value={editProductForm?.product_name || ""}
          onChange={setEditProductForm}
          className="h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-400 placeholder:text-gray-600 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs text-gray-600">Please provide product name.</p>
      </div>

      {/* Product Price */}
      <div className="flex flex-col gap-1">
        <label htmlFor="product_price" className="text-sm font-medium">
          Product Price <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          id="product_price"
          name="product_price"
          placeholder="Enter product price"
          value={editProductForm?.product_price || ""}
          onChange={setEditProductForm}
          className="h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-400 placeholder:text-gray-600 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs text-gray-600">Please provide product price.</p>
      </div>
    </div>
  );
};

const EditCategoryAndDescription = () => {
  const editProductForm = useStore((state) => state.editProductForm);
  const setEditProductForm = useStore((state) => state.setEditProductForm);

  return (
    <div className="flex w-full flex-col gap-5">
      {/* Description */}
      <div className="flex flex-col gap-1">
        <label htmlFor="product_description" className="text-sm font-medium">
          Product Description
        </label>
        <textarea
          id="product_description"
          name="product_description"
          placeholder="Enter product description (Optional)"
          value={editProductForm?.product_description || ""}
          onChange={setEditProductForm}
          className="h-36 w-full resize-none rounded-sm bg-gray-50 p-3 text-sm font-light ring-1 ring-gray-400 placeholder:text-gray-600 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs text-gray-600">
          Please provide product description.
        </p>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-1">
        <label htmlFor="product_category" className="text-sm font-medium">
          Product Category <span className="text-red-500">*</span>
        </label>
        <select
          id="product_category"
          name="product_category"
          value={editProductForm?.product_category || ""}
          onChange={setEditProductForm}
          className="h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-400 focus:bg-white focus:outline-gray-700"
        >
          <option value="">Select category</option>
          <option value="supplements">Supplements</option>
          <option value="drinks">Drinks</option>
          <option value="snacks">Snacks</option>
          <option value="others">Others</option>
        </select>
        <p className="text-xs text-gray-600">Please select product category.</p>
      </div>
    </div>
  );
};

const EditProductImage = () => {
  const editProductForm = useStore((state) => state.editProductForm);
  const setEditProductImage = useStore((state) => state.setEditProductImage);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setEditProductImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="relative h-72 w-72 overflow-hidden rounded-md border border-gray-400 bg-gray-100 shadow-sm">
        <img
          src={editProductForm?.product_image || noImage}
          alt="Product Preview"
          className="h-full w-full object-cover"
        />
      </div>
      <label
        htmlFor="edit_product_image"
        className="cursor-pointer rounded-md bg-black/70 px-4 py-2 text-xs text-white transition hover:bg-black"
      >
        Change Image
      </label>
      <input
        type="file"
        id="edit_product_image"
        name="product_image"
        accept="image/*"
        onChange={handleImageChange}
        className="hidden"
      />
    </div>
  );
};

const EditProductActionBtns = () => {
  // loading
  const [loading, setLoading] = useState(false);

  // state from store
  const user = useStore((state) => state.user);
  const editProductForm = useStore((state) => state.editProductForm);
  const clearEditProductForm = useStore((state) => state.clearEditProductForm);
  const setModal = useStore((state) => state.setModal);
  const setModalAction = useStore((state) => state.setModalAction);
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );

  const saveNewProductDetailsHandler = async () => {
    const data = {
      ...editProductForm,
      image_file: editProductForm?.product_image,
    };

    try {
      setLoading(true);
      const res = await updateProducts(data);
      if (!res.success) {
        throw new Error(res.message);
      }

      clearEditProductForm();
      setModal({
        header: "Success!",
        message: res.message,
        success: true,
      });
      setProductFetchTrigger();
    } catch (error) {
      setModal({
        header: "Error!",
        message: error.message,
        success: false,
      });
    } finally {
      setLoading(false);
    }
  };

  const saveNewProductDetailsPrompt = () => {
    const message = editProductValidation(editProductForm);

    if (!message.success) {
      return setModal(message);
    }
    setModal({
      header: "Save Product Details?",
      message: "Are you sure you want to save product details?",
      success: true,
    });
    setModalAction(() => saveNewProductDetailsHandler());
  };

  return (
    <div className="flex w-full justify-end gap-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={clearEditProductForm}
          className="flex h-8 w-20 cursor-pointer items-center justify-center rounded-sm bg-red-500 text-sm text-white transition-colors duration-300 ease-in-out hover:bg-red-600"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={saveNewProductDetailsPrompt}
          className="flex h-8 w-20 cursor-pointer items-center justify-center rounded-sm bg-emerald-600 text-sm text-white transition-colors duration-300 ease-in-out hover:bg-emerald-700"
        >
          {loading ? <Spinner className="size-5 fill-white" /> : "Save"}
        </button>
      </div>
    </div>
  );
};

export {
  EditProductHeader,
  EditProductBasicInfo,
  EditCategoryAndDescription,
  EditProductImage,
  EditProductActionBtns,
};
