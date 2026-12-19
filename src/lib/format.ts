export function formatKes(amount: number) {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

export function formatAge(hatchedOn: string | null) {
  if (!hatchedOn) return "Age on request";
  const hatched = new Date(hatchedOn);
  const now = new Date();

  let months =
    (now.getFullYear() - hatched.getFullYear()) * 12 +
    (now.getMonth() - hatched.getMonth());

  if (now.getDate() < hatched.getDate()) months -= 1;

  return months < 1 ? "Under 1 mo" : `${months} mos`;
}

export function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString("en-KE", {
    dateStyle: "medium",
    timeZone: "Africa/Nairobi",
  });
}
