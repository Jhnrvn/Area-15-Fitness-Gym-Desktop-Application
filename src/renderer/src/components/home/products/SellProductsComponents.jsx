// store
import useStore from "../../../store/global";
// component
import Select from "react-select";
// react icons
import { CgMathMinus } from "react-icons/cg";
import { CgMathPlus } from "react-icons/cg";

const ProductImage = ({ image }) => {
  return (
    <div className="flex h-80 w-80 items-center justify-center overflow-hidden rounded-md border border-gray-300">
      <img src={image} alt="" className="h-full w-full object-cover" />
    </div>
  );
};

const ProductDetails = ({ data }) => {
  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="line-clamp-1 text-2xl">{data.product_name}</h1>
        <p className="bg-a15fg-yellow w-fit rounded-full px-3 py-1 text-xs font-medium">
          {data.product_category}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <h2 className="text-lg">Price: ₱ {data.product_price.toLocaleString("en-PH", {
              minimumFractionDigits: 2,
            })} </h2>
        <p>|</p>
        <div className="flex items-center justify-center gap-2 py-1 text-xs font-medium text-gray-700">
          <p>Stocks Available: {data.product_stocks}</p>
        </div>
      </div>
      <div>
        <h2 className="mb-1 text-sm font-medium">Description</h2>
        <div className="overflow-hidden rounded-md bg-gray-100 p-3">
          <p className="line-clamp-4 text-xs">{data.product_description}</p>
        </div>
      </div>
    </div>
  );
};

const QuantityAndBuyer = () => {
  // state and setter from store (product slice)
  const sellProduct = useStore((state) => state.sellProduct);
  const buyProduct = useStore((state) => state.buyProduct);
  const incrementQuantity = useStore((state) => state.incrementQuantity);
  const decrementQuantity = useStore((state) => state.decrementQuantity);

  // function that handles the decrement quantity
  const decrementQuantityHandler = () => {
    if (buyProduct.quantity > 1) {
      decrementQuantity();
    }
  };

  // function that handles the increment quantity
  const incrementQuantityHandler = () => {
    if (buyProduct.quantity < sellProduct.product_stocks) {
      incrementQuantity();
    }
  };

  return (
    <div className="flex gap-5">
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">Quantity</h3>
        <div className="flex gap-5">
          <div className="flex items-center">
            <button
              type="button"
              onClick={decrementQuantityHandler}
              className="bg-a15fg-black hover:text-a15fg-yellow flex h-10 w-10 cursor-pointer items-center justify-center rounded-l-md text-white transition-colors duration-300 ease-in-out"
            >
              <CgMathMinus className="size-5" />
            </button>

            <div className="flex h-10 w-20 items-center justify-center bg-gray-100 text-center">
              <p>{buyProduct.quantity}</p>
            </div>

            <button
              type="button"
              onClick={incrementQuantityHandler}
              className="bg-a15fg-black hover:text-a15fg-yellow flex h-10 w-10 cursor-pointer items-center justify-center rounded-r-md text-white transition-colors duration-300 ease-in-out"
            >
              <CgMathPlus className="size-5" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col gap-2">
        <h3 className="text-sm font-medium">Buyer</h3>
        <SearchableDropdown />
      </div>
    </div>
  );
};

const SellingGuide = () => {
  return (
    <div className="rounded-md bg-yellow-50 p-2">
      <p className="text-xs text-yellow-800">
        Choose the product, set the quantity, pick the buyer's name, select
        payment method (cash or GCash), then confirm to complete the sale and
        update the stock.
      </p>
    </div>
  );
};

const SearchableDropdown = () => {
  // action and state from store (product slice)
  const setBuyer = useStore((state) => state.setBuyer);
  const buyerOptions = useStore((state) => state.buyerOptions);

  return (
    <div className="w-full">
      <Select
        options={buyerOptions.memberList}
        onChange={(e) => setBuyer(e)}
        isSearchable
        placeholder="Search member..."
        classNames={{
          control: ({ isFocused }) =>
            [
              "flex border rounded-md shadow-sm w-full h-10 bg-white",
              isFocused
                ? "border-blue-500 ring-1 ring-blue-500"
                : "border-gray-300 hover:border-gray-400",
            ].join(" "),
          input: () => "text-sm text-gray-700 px-1",
          placeholder: () => "text-sm text-gray-400",
          singleValue: () => "text-sm text-gray-900",
          option: ({ isFocused, isSelected }) =>
            [
              "cursor-pointer text-sm px-3 py-2",
              isFocused ? "bg-gray-100" : "",
              isSelected ? "bg-blue-500 text-white" : "",
            ].join(" "),
          menu: () =>
            "mt-1 border border-gray-200 rounded-md shadow-lg bg-white overflow-hidden",
          valueContainer: () => "flex flex-wrap gap-1 px-2 py-1",
          multiValue: () =>
            "flex items-center bg-blue-100 text-blue-800 rounded px-2 py-0.5 text-xs",
          multiValueLabel: () => "text-xs",
          multiValueRemove: () =>
            "ml-1 text-blue-600 hover:text-blue-800 cursor-pointer",
        }}
      />
    </div>
  );
};

const PaymentMethod = () => {
  // action from store (product slice)
  const setBuyProduct = useStore((state) => state.setBuyProduct);

  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-sm font-medium">Payment Method</h3>
      <div className="flex gap-2">
        <div className="flex items-center justify-center gap-2 bg-gray-100 p-2">
          <input
            type="radio"
            name="payment_method"
            id="cash"
            value="Cash"
            onChange={(e) => setBuyProduct(e)}
            className="size-4 cursor-pointer accent-emerald-600"
          />
          <label htmlFor="cash" className="cursor-pointer text-sm">
            Cash
          </label>
        </div>
        <div className="flex items-center justify-center gap-2 bg-gray-100 p-2">
          <input
            type="radio"
            name="payment_method"
            id="gcash"
            value="Gcash"
            onChange={(e) => setBuyProduct(e)}
            className="size-4 cursor-pointer accent-emerald-600"
          />
          <label htmlFor="gcash" className="cursor-pointer text-sm">
            Gcash
          </label>
        </div>
      </div>
    </div>
  );
};

export {
  ProductImage,
  ProductDetails,
  SellingGuide,
  QuantityAndBuyer,
  PaymentMethod,
};
