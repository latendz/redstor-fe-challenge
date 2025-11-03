export const COLLECTIONS_TTL_MS = 5 * 60 * 1000;
export const makeKey = (page: number, perPage: number) => `${page}|${perPage}`;
export const isFresh = (fetchedAt?: number, now = Date.now()) =>
  !!fetchedAt && now - fetchedAt < COLLECTIONS_TTL_MS;
