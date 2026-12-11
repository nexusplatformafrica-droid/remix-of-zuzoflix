export type LugandaFilterItem = { vj?: string | null; genre?: string[] | string | null };

const normalize = (value: string) => value.trim().toLocaleLowerCase();
export const lugandaGenres = (item: LugandaFilterItem): string[] =>
  (Array.isArray(item.genre) ? item.genre : (item.genre ?? "").split(/[·,|]/))
    .map((value) => value.trim()).filter(Boolean);

export function lugandaFilterOptions(items: LugandaFilterItem[]) {
  const unique = (values: string[]) => {
    const options = new Map<string, string>();
    for (const value of values) {
      const label = value.trim();
      if (label && !options.has(normalize(label))) options.set(normalize(label), label);
    }
    return [...options.values()].sort((a, b) => a.localeCompare(b));
  };
  return {
    vjs: unique(items.map((item) => item.vj ?? "")),
    genres: unique(items.flatMap(lugandaGenres)),
  };
}

export function filterLuganda<T extends LugandaFilterItem>(items: T[], vj: string, genre: string): T[] {
  return items.filter((item) =>
    (!vj || normalize(item.vj ?? "") === normalize(vj)) &&
    (!genre || lugandaGenres(item).some((value) => normalize(value) === normalize(genre))),
  );
}