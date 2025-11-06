import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const YearPicker = ({ selectedYear, setSelectedYear }) => {
  return (
    <div className="flex items-center justify-end gap-2">
      <label htmlFor="year" className="text-xs font-medium">
        Select year:
      </label>

      <div className="relative">
        <DatePicker
          id="year"
          selected={selectedYear}
          onChange={(date) => setSelectedYear(date)}
          showYearPicker
          dateFormat="yyyy"
          className="h-8 w-40 cursor-pointer rounded-xs border border-gray-300 bg-white px-3 text-center text-xs focus:border-blue-400 focus:ring-1 focus:ring-blue-300 focus:outline-none"
        />
      </div>
    </div>
  );
};

const DatePickerSelect = ({ attendanceDate, setAttendanceDate }) => {
  return (
    <div className="flex items-center justify-end gap-2">
      <label htmlFor="year" className="text-xs font-medium">
        Select date:
      </label>

      <div className="relative">
        <input
          type="date"
          id="date"
          name="date"
          value={attendanceDate}
          onChange={(e) => setAttendanceDate(e.target.value)}
          className="h-8 w-40 cursor-pointer rounded-xs border border-gray-300 bg-white px-3 text-center text-xs focus:border-blue-400 focus:ring-1 focus:ring-blue-300 focus:outline-none"
        />
      </div>
    </div>
  );
};

export { YearPicker, DatePickerSelect };
