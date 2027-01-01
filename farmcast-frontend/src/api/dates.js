export const toDate = (isoDay) => {
  const [y, m, d] = isoDay.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const toIsoDay = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export const todayIso = () => toIsoDay(new Date());

export const formatDay = (isoDay) =>
  toDate(isoDay).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

export const formatLong = (isoDay) =>
  toDate(isoDay).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const weekday = (isoDay) =>
  toDate(isoDay).toLocaleDateString("en-GB", { weekday: "short" });
export const dayNumber = (isoDay) => toDate(isoDay).getDate();
export const monthShort = (isoDay) =>
  toDate(isoDay).toLocaleDateString("en-GB", { month: "short" });

export const isPast = (isoDay) => isoDay < todayIso();

export const compactDay = (isoDay) => isoDay.replace(/-/g, "");

export const nextDay = (isoDay) => {
  const date = toDate(isoDay);
  date.setDate(date.getDate() + 1);
  return toIsoDay(date);
};
