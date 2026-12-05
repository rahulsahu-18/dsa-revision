// import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
// import { addDays } from "date-fns";

// const TIMEZONE = "Asia/Kolkata";

// export const getTodayIST = () => {
//   return formatInTimeZone(
//     new Date(),
//     TIMEZONE,
//     "yyyy-MM-dd"
//   );
// };

// export const getNextReviewDate = (days: number) => {
//   const today = getTodayIST();

//   const [year, month, day] = today.split("-").map(Number);

//   // Create IST midnight
//   const istDate = fromZonedTime(
//     new Date(year, month - 1, day),
//     TIMEZONE
//   );

//   // Add calendar days
//   return addDays(istDate, days);
// };

import { formatInTimeZone } from "date-fns-tz";
import { addDays, parseISO, format } from "date-fns";

const TIMEZONE = "Asia/Kolkata";

export const getTodayIST = (): string => {
  return formatInTimeZone(new Date(), TIMEZONE, "yyyy-MM-dd");
};

export const getNextReviewDate = (days: number): string => {
  const todayStr = getTodayIST(); // e.g., "2026-12-05"
  
  const futureDate = addDays(parseISO(todayStr), days);
  return format(futureDate, "yyyy-MM-dd");
};