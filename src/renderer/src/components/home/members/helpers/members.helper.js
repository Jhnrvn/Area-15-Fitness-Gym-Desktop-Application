// helper
import { getDate } from "../../../../utils/date_helpers";

/**
 * function that return the membership plan remaining days
 * @param {date} end - membership plan end date
 * @returns {number} - membership plan remaining days
 */
const getRemainingDays = (end) => {
  if (!end) {
    return;
  }

  const endDate = new Date(end);
  const now = new Date();
  const date = endDate - now;
  const remainingDays = Math.ceil(date / (1000 * 60 * 60 * 24));
  if (remainingDays <= 0) return 0;
  return remainingDays;
};

/**
 * function that check if membership plan is expired
 * @param {*} endDate - membership plan end date
 * @returns {boolean}
 */
const isExpired = (endDate) => {
  if (!endDate) {
    return;
  }

  const now = new Date();
  const end = new Date(endDate);
  return now > end;
};

/**
 * function that check if member is already checked in (for showing buttons)
 * @param {*} attendance - member attendance
 * @returns {*}
 */
const memberAttendanceChecker = (attendance) => {
  const now = new Date().setHours(0, 0, 0, 0);
  const alreadyCheckIn = attendance.filter((att) => {
    return new Date(att.time_in).setHours(0, 0, 0, 0) === now;
  });

  return alreadyCheckIn;
};

const attendanceStatus = (attendance) => {
  const now = new Date().setHours(0, 0, 0, 0);

  const visitedToday = attendance.filter((att) => {
    const attDate = new Date(att?.time_in).setHours(0, 0, 0, 0);
    if (attDate === now) return att;
  });

  if (visitedToday.length === 0) {
    return {
      isVisited: false,
      status: "No Visit",
      message: "You have not clocked in today yet!",
    };
  }

  if (visitedToday[0]?.time_out) {
    return {
      isVisited: true,
      status: "Left Gym",
      time: `Out: ${getDate(visitedToday[0]?.time_out)}`,
      message: "You have clocked out today!",
    };
  }

  return {
    isVisited: true,
    status: "Working Out",
    time: `in: ${getDate(visitedToday[0]?.time_in)}`,
    message: "You have not clocked in today yet!",
  };
};

const displayInTime = (attendance) => {
  const now = new Date().setHours(0, 0, 0, 0);

  const visitedToday = attendance.filter((att) => {
    const attDate = new Date(att?.time_in).setHours(0, 0, 0, 0);
    if (attDate === now) return att;
  });

  if (!visitedToday[0]?.time_in) {
    return "-";
  }
  return getDate(visitedToday[0]?.time_in);
};

const displayOutTime = (attendance) => {
  const now = new Date().setHours(0, 0, 0, 0);

  const visitedToday = attendance.filter((att) => {
    const attDate = new Date(att?.time_in).setHours(0, 0, 0, 0);
    if (attDate === now) return att;
  });

  if (!visitedToday[0]?.time_out) {
    return "-";
  }
  return getDate(visitedToday[0]?.time_out);
};

export {
  getRemainingDays,
  isExpired,
  memberAttendanceChecker,
  attendanceStatus,
  displayInTime,
  displayOutTime,
};
