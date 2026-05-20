export function parseEraYears(yearsStr: string): { start: number; end: number } {
  const [a, b] = yearsStr.split(/[–-]/).map(s => parseInt(s.trim(), 10));
  return { start: a, end: b || new Date().getFullYear() };
}
