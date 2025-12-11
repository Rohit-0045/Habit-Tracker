// Small date helpers used by streaks & calendar
export const isoDate = (d = new Date()) => d.toISOString().slice(0, 10); // YYYY-MM-DD

export const lastNDates = (n: number) => {
  const arr: string[] = [];
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    arr.push(isoDate(d));
  }
  return arr; // oldest -> newest
};
