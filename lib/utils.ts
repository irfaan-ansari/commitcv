import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";
import { SITE_URL } from "./site.config";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * format the date
 * @param {date} date to be formatted
 * @returns {string} relative date eg. 1d ago
 */
export function formatDate(date: string | number): string {
  let currentDate = new Date();
  if (typeof date === "string" && !date.includes("T")) {
    date = `${date}T00:00:00`;
  }
  let targetDate = new Date(date);

  let yearsAgo = currentDate.getFullYear() - targetDate.getFullYear();
  let monthsAgo = currentDate.getMonth() - targetDate.getMonth();
  let daysAgo = currentDate.getDate() - targetDate.getDate();

  let formattedDate = "";

  if (yearsAgo > 0) {
    formattedDate = `${yearsAgo}y ago`;
    return targetDate.toLocaleString("en-us", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } else if (monthsAgo > 0) {
    formattedDate = `${monthsAgo}mo ago`;
  } else if (daysAgo > 0) {
    formattedDate = `${daysAgo}d ago`;
  } else {
    formattedDate = "Today";
  }

  return formattedDate;
}

/**
 * Get the from and to date
 * @param {number} year
 * @returns {{ from: Date, to: Date }}
 */
export const getYearRange = (year: number) => ({
  from: new Date(Date.UTC(year, 0, 1)).toISOString(),
  to: new Date(Date.UTC(year, 11, 31, 23, 59, 59)).toISOString(),
});

export const COLORS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];

/**
 * get graph color based on contribution count
 * @param {count} count contribution count
 * @returns {string} color code #161b22
 */
export const getColor = (count: number) => {
  if (count === 0) return COLORS[0];
  if (count <= 3) return COLORS[1];
  if (count <= 6) return COLORS[2];
  if (count <= 9) return COLORS[3];
  return COLORS[4];
};

export const truncate = (str: string | null, length: number) => {
  if (!str || str.length <= length) return str;
  return `${str.slice(0, length - 3)}...`;
};

export function absoluteUrl(path = "/") {
  return `${SITE_URL}/${path.replace(/^\/+/, "")}`;
}
