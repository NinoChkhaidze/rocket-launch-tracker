// Helpers for reading launch records. Every getter returns "" when a field is missing.

export const getMissionName = (launch) => launch?.mission?.name || launch?.name || "";
export const getRocket = (launch) => launch?.rocket?.configuration?.name || "";
export const getSite = (launch) => launch?.pad?.location?.name || "";
export const getCompany = (launch) => launch?.launch_service_provider?.name || "";

// null for a missing or invalid date.
function toDate(value) {
  const date = new Date(value || NaN);
  return Number.isNaN(date.getTime()) ? null : date;
}

const format = (value, options) => toDate(value)?.toLocaleString(undefined, options) || "";

export const formatDate = (value) =>
  format(value, { year: "numeric", month: "short", day: "numeric" });
export const formatDateTime = (value) =>
  format(value, { dateStyle: "medium", timeStyle: "short" });
