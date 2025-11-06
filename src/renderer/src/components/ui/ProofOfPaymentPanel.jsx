import useStore from "../../store/global";
import AnimatedContent from "../AnimatedContent/AnimatedContent";

const ProofOfPaymentPanel = ({ proof }) => {
  const closeViewProof = useStore((state) => state.closeViewProof);

  return (
    <section className="fixed inset-0 z-60 flex h-full w-full items-center justify-center bg-black/40">
      <div className="w-full max-w-80">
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
          <div className="flex h-150 w-80 flex-col overflow-hidden rounded-md bg-white p-4 shadow-md">
            {/* Header */}
            <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-2">
              <h1 className="text-lg font-medium">Proof of Payment</h1>
              <button
                type="button"
                onClick={closeViewProof}
                className="cursor-pointer rounded-sm bg-gray-200 px-3 py-1 text-sm transition-colors duration-300 ease-in hover:bg-gray-300"
              >
                Close
              </button>
            </div>

            {/* Proof Image */}
            <div className="flex flex-1 items-center justify-center">
              {proof ? (
                <img
                  src={proof}
                  alt="Proof of Payment"
                  className="max-h-120 w-auto rounded-md border border-gray-300 object-contain shadow-sm"
                />
              ) : (
                <p className="text-sm text-gray-500">
                  No proof image available.
                </p>
              )}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default ProofOfPaymentPanel;
