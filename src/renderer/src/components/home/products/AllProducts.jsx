// store
import useStore from "../../../store/global";
// components
import NothingToDisplay from "../../../components/ui/NothingToDisplay";
import SearchProduct from "./SearchProduct";
import { RefreshBtn } from "../../ui/Buttons";
import ProductCard from "./ProductCard";
// react icons
import { AiFillProduct } from "react-icons/ai";


const PendingOrdersBtn = () => {
  //state and action from store
  const orders = useStore((state) => state.orders);
  const pending = orders.filter((order) => order.status === "Pending").length;
  const showPendingOrdersPanel = useStore(
    (state) => state.showPendingOrdersPanel,
  );
  return (
    <button
      type="button"
      onClick={() => showPendingOrdersPanel(true)}
      className="relative cursor-pointer rounded-sm bg-gray-200 px-2 text-sm transition-colors duration-300 ease-in hover:bg-gray-300"
    >
      {pending > 0 && (
        <p className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
          {pending}
        </p>
      )}
      Pending Orders
    </button>
  );
};

const ProductsListHeader = () => {
  // action from store
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );

  return (
    <div className="text-a15fg-black flex items-center justify-between">
      <div className="flex">
        <div className="flex items-center justify-center pr-3">
          <AiFillProduct className="size-7" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="font-medium">All Gym Products</h2>
          <p className="text-xs text-gray-600">list of gym products</p>
        </div>
      </div>
      <div className="flex h-full gap-3">
        <PendingOrdersBtn />
        <SearchProduct />
        <RefreshBtn
          className="hover:bg-gray-200"
          onClick={setProductFetchTrigger}
        />
      </div>
    </div>
  );
};

const ProductsList = () => {
  const productsList = useStore((state) => state.productsList);

  // if no products, return null
  if (!productsList) return null;

  const products = productsList.products;
  const len = products.length;

  return (
    <div className="flex min-h-120 flex-col gap-3 p-3">
      <ProductsListHeader />
      <div className="grid grid-cols-4 gap-5 xl:grid-cols-6">
        {len > 0
          ? products.map((product, index) => (
              <ProductCard product={product} key={index} />
            ))
          : null}
      </div>

      {len > 0 ? null : (
        <NothingToDisplay
          text="No Products to display"
          subtext="Add Products"
        />
      )}
    </div>
  );
};

const AllProducts = () => {
  return (
    <section className="flex h-full w-full flex-col gap-5 rounded-sm bg-white shadow-sm ring-1 ring-neutral-300">
      <ProductsList />
    </section>
  );
};

export default AllProducts;
