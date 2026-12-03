/** Today's date as YYYY-MM-DD in the app's time zone (Europe/Warsaw by default). */
export function todayIso(now: Date = new Date(), timeZone = process.env.APP_TIME_ZONE ?? "Europe/Warsaw"): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}
