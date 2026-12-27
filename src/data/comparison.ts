// Eurostat CEI_WM011, municipal waste recycling, 2024 extract (15 October 2026).
export interface Rate {
  country: string;
  year: number;
  rate: number | null;
  note?: string;
}
export const rates: Rate[] = [
  { country: "Portugal", year: 2024, rate: 32.9 },
  { country: "Spain", year: 2024, rate: 42.5, note: "estimated" },
  { country: "France", year: 2024, rate: 45.5, note: "break in series" },
  { country: "Germany", year: 2024, rate: 69 },
  { country: "Liechtenstein", year: 2024, rate: null },
  { country: "Luxembourg", year: 2024, rate: 56.5 },
];

export function difference(a: Rate, b: Rate) {
  if (a.rate === null || b.rate === null || a.year !== b.year) return null;
  return Math.abs(a.rate - b.rate).toFixed(1);
}
