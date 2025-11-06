// store
import useStore from "../../../store/global";
// react icons
import { SlOptions } from "react-icons/sl";

const ProductCard = ({ product }) => {
  const setProductDetails = useStore((state) => state.setProductDetails);
  const setSellProduct = useStore((state) => state.setSellProduct);
  const stocks = product.product_stocks;

  return (
    <div className="flex h-105 flex-col overflow-hidden rounded-md border border-gray-300 shadow-sm">
      {/* image */}
      <div className="h-50">
        <img
          src={product.product_image}
          alt="product image"
          className="h-full w-full object-cover"
        />
      </div>

      {/* card body */}
      <div className="flex flex-1 flex-col p-5">
        {/* title & description */}
        <div className="flex flex-col gap-2">
          <h1
            title={product.product_name}
            className="truncate text-sm font-medium"
          >
            {product.product_name}
          </h1>

          <p className="font-medium">
            ₱{" "}
            {product.product_price.toLocaleString("en-PH", {
              minimumFractionDigits: 2,
            })}
          </p>
          <p className="text-xs text-gray-500">
            Available: {product.product_stocks}
          </p>
          {/* fixed height description */}
          <p
            title={product.product_description}
            className="line-clamp-3 h-12 overflow-hidden text-xs text-gray-500"
          >
            {product.product_description}
          </p>
        </div>

        {/* buttons pinned at bottom */}
        <div className="mt-auto flex gap-2">
          <button
            type="button"
            onClick={() => setProductDetails(product)}
            title="options"
            className="bg-a15fg-black cursor-pointer rounded-sm px-3 py-1 text-sm text-white"
          >
            <SlOptions />
          </button>

          <button
            type="button"
            title={stocks <= 0 ? "No stocks" : "Sell"}
            disabled={stocks <= 0}
            onClick={() => setSellProduct(product)}
            className={`w-full cursor-pointer rounded-sm bg-blue-600 px-3 py-1 text-sm text-white transition-colors duration-300 ease-in-out hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600`}
          >
            {stocks <= 0 ? "No stocks" : "Sell"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
