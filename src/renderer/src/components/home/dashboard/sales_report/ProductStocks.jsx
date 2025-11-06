// store
import useStore from "../../../../store/global";

const TotalProductStock = () => {
  const productsList = useStore((state) => state.productsList);
  if (!productsList) return null;
  const products = productsList.products;

  const totalStocks = products.reduce((total, product) => {
    return (total += product.product_stocks);
  }, 0);

  console.log(totalStocks);

  return (
    <div className="overflow-hidden bg-gray-50 p-3 rounded-xs">
      <div className="bg-a15fg-black flex h-10 items-center justify-center p-6 text-center text-lg text-white">
        <h2>Products</h2>
      </div>
      <div className="bg-gray-50 py-5">
        <p className="text-center text-3xl">{totalStocks}</p>
        <p className="text-center text-xs text-gray-500">Total Stocks</p>
      </div>
    </div>
  );
};

const ProductStockCountCard = ({ product }) => {
  const cardColorHandler = () => {
    if (product.product_stocks === 0) {
      return {
        bg: "bg-red-100",
        text: "text-red-700",
        border: "border-red-400",
      };
    }

    if (product.product_stocks < 10 && product.product_stocks > 0) {
      return {
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        border: "border-yellow-400",
      };
    }

    return {
      bg: "bg-green-100",
      text: "text-emerald-700",
      border: "border-emerald-400",
    };
  };

  const { bg, text, border } = cardColorHandler();

  return (
    <div
      title={product.product_name}
      className={`rounded-xs border py-5 ${bg} ${border}`}
    >
      <div className="flex flex-col gap-2">
        <h3
          className={`line-clamp-1 px-1 text-center text-xs font-medium ${text}`}
        >
          {product.product_name}
        </h3>
        <p className={`text-center font-medium ${text}`}>
          {product.product_stocks}
        </p>
      </div>
    </div>
  );
};

const ProductStocksContainer = () => {
  // state from store (product slice)
  const productsList = useStore((state) => state.productsList);
  if (!productsList) return null;

  const products = productsList.products;
  const len = products.length;

  return (
    <div className="flex h-full flex-col gap-3 bg-gray-50 p-3">
      <h2 className="text-center">Units Remaining</h2>
      <div className="grid gap-3 overflow-hidden xl:grid-cols-2">
        {products.map((product, index) => (
          <ProductStockCountCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

const ProductStocks = () => {
  return (
    <div className="flex flex-col gap-3">
      <TotalProductStock />
      <ProductStocksContainer />
    </div>
  );
};

export default ProductStocks;
