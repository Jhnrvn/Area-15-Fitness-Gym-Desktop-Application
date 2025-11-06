import useStore from "../../../store/global";

const UserFilter = () => {
  // state and actions from store (staff slice)
  const staffList = useStore((state) => state.staffList);
  const logsFilter = useStore((state) => state.logsFilter);
  const setLogsFilter = useStore((state) => state.setLogsFilter);

  return (
    <div className="flex items-center justify-center gap-2">
      <label htmlFor="user" className="text-xs font-medium">
        Filter by user:
      </label>
      <select
        name="user"
        id="user"
        value={logsFilter.user}
        onChange={(e) => setLogsFilter(e)}
        className="focus:outline-a15fg-black h-8 w-50 cursor-pointer rounded-xs px-3 text-xs ring-1 ring-gray-300"
      >
        <option value="">All</option>

        {staffList.map((staff) => {
          return (
            <option key={staff._id} value={staff._id}>
              {staff.name.firstName} {staff.name.lastName}
            </option>
          );
        })}
      </select>
    </div>
  );
};

const DateFilter = () => {
  // state and actions from store (logs slice)
  const logsFilter = useStore((state) => state.logsFilter);
  const setLogsFilter = useStore((state) => state.setLogsFilter);

  return (
    <div className="flex items-center justify-center gap-2">
      <label htmlFor="date" className="text-xs font-medium">
        Filter by date:
      </label>
      <input
        type="date"
        id="date"
        name="date"
        value={logsFilter.date}
        onChange={(e) => setLogsFilter(e)}
        className="focus:outline-a15fg-black h-8 w-50 cursor-pointer rounded-xs px-3 text-xs ring-1 ring-gray-300"
      />
    </div>
  );
};

export { UserFilter, DateFilter };
