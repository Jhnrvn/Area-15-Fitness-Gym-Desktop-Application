// store
import useStore from "../store/global";
// react router
import { Outlet } from "react-router";
// components
import Products_Nav from "../components/home/products/Products_Nav";
import CountCard from "../components/ui/CountCard";
// react icons

import { BsGraphDown } from "react-icons/bs";
import { RiTimerFill } from "react-icons/ri";
import { LuPhilippinePeso } from "react-icons/lu";
import { FaShoppingCart } from "react-icons/fa";
import { AiFillProduct } from "react-icons/ai";

const ProductsPage = () => {
  // state from store (product slice)
  const productsList = useStore((state) => state.productsList);
  const productSales = useStore((state) => state.productSales);
  const orders = useStore((state) => state.orders);
  const pending = orders.filter((order) => order.status === "Pending").length;

  // if no products, return null
  if (!productsList) return null;

  const { totalProductsSold = 0, totalSalesAmount = 0 } = productSales;

  return (
    <section className="scrollbar-hide w-full">
      <div className="min-h-screen p-3">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3">
          <div className="inset-shadow-md flex w-full justify-between rounded-sm bg-white p-3 shadow-sm ring-1 ring-neutral-300">
            <Products_Nav />
            <div className="flex w-full max-w-200 justify-end gap-3">
              <CountCard
                text="Products"
                textColor="text-blue-700"
                count={productsList.total}
                icon="bg-blue-500"
                className="border-blue-400 bg-blue-50"
              >
                <AiFillProduct className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Sold"
                textColor="text-emerald-700"
                count={totalProductsSold}
                icon="bg-emerald-500"
                className="border-emerald-400 bg-emerald-50"
              >
                <FaShoppingCart className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Sales Amount"
                textColor="text-yellow-700"
                count={
                  totalSalesAmount.toLocaleString("en-PH", {
                    minimumFractionDigits: 2,
                  }) || 0
                }
                icon="bg-yellow-500"
                className="border-yellow-400 bg-yellow-50"
              >
                <LuPhilippinePeso className="size-6 text-white" />
              </CountCard>
              <CountCard
                text="Low Stock"
                textColor="text-red-700"
                count={productsList.lowStockProducts}
                icon="bg-red-500"
                className="border-red-400 bg-red-50"
              >
                <BsGraphDown className="size-6 text-white" />
              </CountCard>
            </div>
          </div>
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default ProductsPage;
