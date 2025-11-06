// store
import useStore from "../../../store/global";
// helpers
import {
  actionColor,
  memberName,
  planName,
  productName,
  totalAmount,
} from "./helpers/helper";
import { getDate } from "../../../utils/date_helpers";

const ProofOfPayment = ({ log }) => {
  const setViewProof = useStore((state) => state.setViewProof);

  if (!log.proof) return "";
  return (
    <div>
      <p
        onClick={() => setViewProof(log.proof)}
        className="cursor-pointer font-light text-blue-500 hover:underline"
      >
        Proof of Payment
      </p>
    </div>
  );
};

const LogsTableRow = ({ log }) => {
  return (
    <tr className="cursor-pointer border-t border-gray-300 text-xs transition-colors duration-300 even:bg-gray-100 hover:bg-gray-200">
      {/* display action */}
      <td
        className={`w-30 py-5 text-center font-semibold ${actionColor(log.action)}`}
      >
        {log.action}
      </td>

      {/* display user */}
      <td className="w-30 py-4 text-center font-medium">
        {(log.user?.name.firstName || "Unrecognized") +
          " " +
          (log.user?.name.lastName || "User")}
      </td>

      {/* display message */}
      <td className="w-30 py-4 text-center font-medium">{log.message}</td>

      <td className="text-center font-semibold">{memberName(log?.member)}</td>
      <td className="text-center font-semibold">{planName(log?.membership)}</td>
      <td className="text-center font-semibold">
        <div>
          <p>{productName(log?.product)}</p>
          <ProofOfPayment log={log} />
        </div>
      </td>
      <td
        className={`text-center ${log?.amount > 0 ? `font-medium ${log?.status ? "text-emerald-600" : "text-red-600"} italic` : "font-semibold"}`}
      >
        {totalAmount(log?.amount, log?.status)}
      </td>

      {/* display date */}
      <td className="w-30 py-4 text-center font-medium">
        {getDate(log.createdAt)}
      </td>
    </tr>
  );
};

export default LogsTableRow;
