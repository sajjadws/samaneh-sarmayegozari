export const toEnglishDigits = (value) =>
  String(value).replace(/[۰-۹٠-٩]/g, (digit) => {
    const index = "۰۱۲۳۴۵۶۷۸۹".indexOf(digit);
    return String(index === -1 ? "٠١٢٣٤٥٦٧٨٩".indexOf(digit) : index);
  });

export const removeFormatting = (value) => toEnglishDigits(value).replace(/,/g, "");