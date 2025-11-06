//components
import useStore from "../../../store/global";
import AnimatedContent from "../../AnimatedContent/AnimatedContent";
import { RefreshBtn } from "../../ui/Buttons";
import Spinner from "../../ui/Spinner";
import PendingOrderCard from "./PendingOrderCard";

const PendingOrdersPanel = () => {
  const showPendingOrdersPanel = useStore(
    (state) => state.showPendingOrdersPanel,
  );
  const setProductFetchTrigger = useStore(
    (state) => state.setProductFetchTrigger,
  );
  const orders = useStore((state) => state.orders); //
  const loading = useStore((state) => state.loadingOrders); // optional

  // filter only pending
  const pendingOrders =
    orders?.filter((order) => order.status === "Pending") || [];

  return (
    <section className="fixed inset-0 z-40 flex h-full w-full items-center justify-center bg-black/40">
      <div className="w-full max-w-150">
        <AnimatedContent
          distance={0}
          direction="vertical"
          reverse
          duration={0.3}
          ease="power3.out"
          initialOpacity={0.1}
          animateOpacity
          scale={1.1}
          threshold={0.3}
          delay={0}
        >
          <div className="flex h-100 w-150 flex-col gap-3 overflow-y-auto rounded-md bg-white p-5 shadow-md">
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <h1 className="text-lg font-medium">Pending Orders</h1>
              <div className="flex items-center gap-2">
                <RefreshBtn
                  className="hover:bg-gray-200"
                  onClick={() => setProductFetchTrigger()}
                />
                <button
                  type="button"
                  onClick={() => showPendingOrdersPanel(false)}
                  className="cursor-pointer rounded-sm bg-gray-200 px-3 py-1 text-sm transition-colors duration-300 ease-in hover:bg-gray-300"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Body content */}
            {loading ? (
              <div className="flex flex-1 items-center justify-center">
                <Spinner />
              </div>
            ) : pendingOrders.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-gray-500">
                <p className="text-sm">No pending orders yet.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4 overflow-y-auto">
                {pendingOrders.map((order) => (
                  <PendingOrderCard key={order._id} order={order} />
                ))}
              </div>
            )}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default PendingOrdersPanel;
