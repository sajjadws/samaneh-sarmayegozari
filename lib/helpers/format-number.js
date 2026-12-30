import { toEnglishDigits } from "./to-english-number";

export const formatNumber = (value) => {
  if (value === "" || value == null) return "";

  return toEnglishDigits(value)
    .replace(/,/g, "")
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};
