interface ProjectLike {
  id: string;
  data: { order: number; hidden: boolean };
}

/** Throws when two projects share an `order`, so the list never depends on a tie. */
export function assertUniqueOrder(projects: readonly ProjectLike[]): void {
  const seen = new Map<number, string>();
  for (const { id, data } of projects) {
    const other = seen.get(data.order);
    if (other !== undefined)
      throw new Error(
        `Projects "${other}" and "${id}" share order ${data.order}. Give each shown project its own order.`,
      );
    seen.set(data.order, id);
  }
}

/** The projects that are shown on the site, in display order. */
export function visibleProjects<T extends ProjectLike>(
  projects: readonly T[],
): T[] {
  const shown = projects.filter((project) => !project.data.hidden);
  assertUniqueOrder(shown);
  return shown.sort((a, b) => a.data.order - b.data.order);
}

/**
 * The project after `id` in display order, wrapping around to the first. There is none
 * when `id` is not shown or is the only project.
 */
export function nextProject<T extends ProjectLike>(
  projects: readonly T[],
  id: string,
): T | undefined {
  const shown = visibleProjects(projects);
  const index = shown.findIndex((project) => project.id === id);
  if (index === -1 || shown.length < 2) return undefined;
  return shown[(index + 1) % shown.length];
}
