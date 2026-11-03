const departureDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDepartureRange(departure: {
  startDate: string;
  endDate: string;
}) {
  return `${departureDateFormatter.format(new Date(`${departure.startDate}T00:00:00Z`))} – ${departureDateFormatter.format(new Date(`${departure.endDate}T00:00:00Z`))}`;
}
