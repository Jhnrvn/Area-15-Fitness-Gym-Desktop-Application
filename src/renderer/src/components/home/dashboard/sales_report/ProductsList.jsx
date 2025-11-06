// react hooks
import { useState } from "react";
// store
import useStore from "../../../../store/global";
// components
import Spinner from "../../../ui/Spinner";

const Header = () => {
  return (
    <div className="w-full rounded-sm border border-green-400 bg-green-50 p-3">
      <h2 className="font-semibold text-green-700">Daily Product Sales</h2>
      <p className="text-xs text-green-700">
        View all products sold for the selected day.
      </p>
    </div>
  );
};

const ProductCard = ({ title, totalAmount = 0, quantity = 0 }) => {
  return (
    <div className="flex items-center justify-between rounded-sm border border-gray-300 bg-white p-3 shadow-sm">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-gray-500">
          Quantity: <span className="font-semibold">{quantity}</span>
        </p>
      </div>
      <p className="text-sm text-green-700 italic">
        ₱ {totalAmount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
      </p>
    </div>
  );
};

const ProductsList = () => {
  const dailyRevenue = useStore((state) => state.dailyRevenue);
  const products =
    dailyRevenue?.data?.products?.length > 0
      ? dailyRevenue?.data?.products
      : [];

  return (
    <div className="flex h-65 w-full flex-col gap-3 rounded-sm border border-gray-300 p-3">
      <Header />
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product._id}
              title={product._id}
              totalAmount={product.totalAmount}
              quantity={product.quantity}
            />
          ))
        ) : (
          <p className="text-center text-sm text-gray-500">
            No product sales recorded for this day.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductsList;
