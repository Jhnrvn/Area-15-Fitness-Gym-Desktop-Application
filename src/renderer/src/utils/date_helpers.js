const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];

// format date to MM DD, YYYY
const formatDate = (dateInfo) => {
  if (!dateInfo) {
    return "-";
  }
  const date = new Date(dateInfo);
  const month = months[date.getMonth()];
  const month_date = date.getDate();
  const year = date.getFullYear();

  return `${month} ${month_date}, ${year}`;
};

// format time
const getDate = (dateInfo) => {
  if (!dateInfo) {
    return "-";
  }

  const date = new Date(dateInfo);
  const hour = date.getHours();
  const minute = date.getMinutes();
  const am_pm = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;
  const formattedMinute = minute < 10 ? `0${minute}` : minute;

  return `${formattedHour}:${formattedMinute} ${am_pm}`;
};

// check if update is allowed for admin
const isUpdateAllowed = (last_updated) => {
  const date = new Date(last_updated);
  const current_date = new Date();
  const year_dff = current_date.getFullYear() - date.getFullYear();
  const month_diff = current_date.getMonth() - date.getMonth();
  let diff = 0;

  if (year_dff > 0) {
    return { isAllowed: true };
  }

  if (month_diff > 0) {
    diff = current_date.getDate() - date.getDate();
  } else {
    diff = current_date.getDate() - date.getDate() + 30 * month_diff;
  }

  if (diff < 15) {
    return { isAllowed: false, daysLeft: 15 - diff };
  }
  return { isAllowed: true };
};

export { formatDate, getDate, isUpdateAllowed };
