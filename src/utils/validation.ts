export function parsePositiveId(value: unknown): number | null {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null;

  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export class InputError extends Error {}

export function requireId(value: unknown, label: string): number {
  const id = parsePositiveId(value);
  if (id === null) throw new InputError(`Ungültige ${label}.`);
  return id;
}

export function getRange(query: { page?: unknown; limit?: unknown }) {
  const page = requireId(query.page ?? "1", "Seitenzahl");
  const limit = requireId(query.limit ?? "50", "Seitengröße");
  if (limit > 100 || !Number.isSafeInteger(page * limit)) {
    throw new InputError("Ungültiger Seitenbereich.");
  }
  // Supabase zählt den letzten Index mit.
  return { from: (page - 1) * limit, to: page * limit - 1 };
}
