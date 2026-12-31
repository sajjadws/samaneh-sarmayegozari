import { toJalaali, jalaaliMonthLength } from "jalaali-js";

const normalizeDate = (value) => {
  const toJalaliArray = (date) => {
    if (isNaN(date.getTime())) return [];

    const { jy, jm, jd } = toJalaali(
      date.getUTCFullYear(),
      date.getUTCMonth() + 1,
      date.getUTCDate()
    );

    return [jy, jm, jd];
  };

  if (value instanceof Date) {
    return toJalaliArray(value);
  }

  if (typeof value !== "string") return [];

  const normalized = value
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));

  if (normalized.includes("T")) {
    return toJalaliArray(new Date(normalized));
  }

  const [year, month, day] = normalized.split(/[-/]/).map(Number);

  if (![year, month, day].every(Number.isFinite)) return [];

  // اگر تاریخ به صورت میلادی و رشته‌ای باشد
  if (year >= 1700) {
    return toJalaliArray(new Date(Date.UTC(year, month - 1, day)));
  }

  // اگر تاریخ از قبل شمسی باشد
  return [year, month, day];
};

export const getDuration = (startDate, endDate) => {
  if (!startDate || !endDate) return "";

  const [sy, sm, sd] = normalizeDate(startDate);
  const [ey, em, ed] = normalizeDate(endDate);

  if (
    ![sy, sm, sd, ey, em, ed].every(Number.isFinite) ||
    sm < 1 ||
    sm > 12 ||
    em < 1 ||
    em > 12 ||
    sd < 1 ||
    sd > jalaaliMonthLength(sy, sm) ||
    ed < 1 ||
    ed > jalaaliMonthLength(ey, em)
  ) {
    return "";
  }

  const startValue = sy * 10000 + sm * 100 + sd;
  const endValue = ey * 10000 + em * 100 + ed;

  if (endValue <= startValue) return "";

  let years = ey - sy;
  let months = em - sm;
  let days = ed - sd;

  if (days < 0) {
    months--;

    const previousMonth = em === 1 ? 12 : em - 1;
    const previousYear = em === 1 ? ey - 1 : ey;

    days += jalaaliMonthLength(previousYear, previousMonth);
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return (
    [years > 0 && `${years} سال`, months > 0 && `${months} ماه`, days > 0 && `${days} روز`]
      .filter(Boolean)
      .join(" و ") || "کمتر از یک روز"
  );
};