// The terms of the two offers in mini-dataspace, as its demo applies them.
export const members = ["University", "Tour company"] as const;
export const datasets = ["Nest totals", "Nest locations"] as const;
export const dates = ["Today", "After 1 January 2030"] as const;

export function access(member: string, dataset: string, date: string) {
  if (dataset === "Nest totals") return { allowed: true, reason: "Every member may use the totals." };
  if (member !== "University") return { allowed: false, reason: "The locations are for approved research only." };
  if (date !== "Today") return { allowed: false, reason: "The terms have ended, so the next read is refused." };
  return { allowed: true, reason: "Approved for research, and the terms still hold." };
}
