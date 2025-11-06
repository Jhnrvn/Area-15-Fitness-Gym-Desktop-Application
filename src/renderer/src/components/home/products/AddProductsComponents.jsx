// react hooks
import { useState, useEffect } from "react";
// store
import useStore from "../../../store/global";
// image
import noImage from "../../../assets/imgs/preview_placeholder.svg";

const ProductBasicInfo = () => {
  const product = useStore((state) => state.product);
  const setProduct = useStore((state) => state.setProduct);

  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="product_name" className="text-sm font-medium">
          Product Name <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="text"
          id="product_name"
          name="product_name"
          placeholder="e.g. Whey Protein"
          value={product?.product_name || ""}
          onChange={(e) => setProduct(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide product name.
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="product_price" className="text-sm font-medium">
          Product Price <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="number"
          id="product_price"
          name="product_price"
          placeholder="enter product price"
          value={product?.product_price || ""}
          onChange={(e) => setProduct(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide product price.
        </p>
      </div>

      <div className="flex w-full flex-col gap-1">
        <label htmlFor="product_stocks" className="text-sm font-medium">
          Product Stocks <span className="font-extrabold text-red-500">*</span>
        </label>
        <input
          type="number"
          id="product_stocks"
          name="product_stocks"
          placeholder="enter product stocks"
          value={product?.product_stocks || ""}
          onChange={(e) => setProduct(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide product stocks.
        </p>
      </div>
    </div>
  );
};

const CategoryAndDescription = () => {
  const product = useStore((state) => state.product);
  const setProduct = useStore((state) => state.setProduct);

  return (
    <div className="flex h-full w-full flex-col gap-5">
      <div className="col-span-2 flex h-full flex-col gap-1">
        <label htmlFor="product_description" className="text-sm font-medium">
          Product Description{" "}
        </label>
        <textarea
          id="product_description"
          name="product_description"
          placeholder="Enter product description (Optional)"
          value={product?.product_description || ""}
          onChange={(e) => setProduct(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-36 w-full rounded-sm bg-gray-50 p-3 text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        />
        <p className="text-xs font-medium text-gray-700">
          Please provide description of the product.
        </p>
      </div>
      <div className="flex w-full flex-col gap-1">
        <label htmlFor="product_category" className="text-sm font-medium">
          Product Category{" "}
          <span className="font-extrabold text-red-500">*</span>
        </label>
        <select
          id="product_category"
          name="product_category"
          value={product?.product_category || ""}
          onChange={(e) => setProduct(e)}
          className="placeholder:text-a15fg-black focus:bg-white-50 h-10 w-full rounded-sm bg-gray-50 px-3 text-center text-sm font-light ring-1 ring-gray-500 focus:bg-white focus:outline-gray-700"
        >
          <option value="">Select condition</option>
          <option value="supplements">Supplements</option>
          <option value="drinks">Drinks</option>
          <option value="snacks">Snacks</option>
          <option value="others">Others</option>
        </select>
        <p className="text-xs font-medium text-gray-700">
          Please select the product category.
        </p>
      </div>
    </div>
  );
};

const ProductImage = () => {
  // state and setter from store (product slice)
  const product = useStore((state) => state.product);
  const setProductImage = useStore((state) => state.setProductImage);

  // handle the setting of image
  const handleImageChange = (e) => {
    if (e.target.type === "file") {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setProductImage(reader.result);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  return (
    <div
      onChange={(e) => handleImageChange(e)}
      className="relative flex h-70 min-w-70 items-center justify-center overflow-hidden rounded-md border border-gray-500 bg-gray-100"
    >
      <img
        src={product?.image_file || noImage}
        alt="preview"
        className="h-full w-full object-cover"
      />
      <input
        type="file"
        id="product_image"
        name="product_image"
        accept="image/*"
        className="absolute hidden h-full"
      />
      <label
        htmlFor="product_image"
        className="absolute flex h-full w-full cursor-pointer items-center justify-center"
      ></label>
    </div>
  );
};

export { ProductBasicInfo, CategoryAndDescription, ProductImage };
