export const statuses = ['preparation', 'active', 'closed', 'completed'] as const;
export type Status = typeof statuses[number];

export function validateConfig(config: {
  edition: number;
  deadline: string;
  status: string;
  totalWishes: number | null;
  filledWishes?: number | null;
  inProgressWishes?: number | null;
  receivedGifts: number | null;
}) {
  const wishCounts = [config.filledWishes ?? null, config.inProgressWishes ?? null];
  for (const count of [config.totalWishes, ...wishCounts, config.receivedGifts]) {
    if (count !== null && (!Number.isSafeInteger(count) || count < 0)) {
      throw new Error('Wish and gift counts must be nonnegative safe integers or null.');
    }
  }
  const total = config.totalWishes;
  if (total !== null && wishCounts.some(count => count !== null && count > total)) {
    throw new Error('Wish counts cannot exceed the total number of wishes.');
  }
  const deadline = new Date(config.deadline + 'T12:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(config.deadline) ||
      Number.isNaN(deadline.getTime()) ||
      deadline.toISOString().slice(0, 10) !== config.deadline) {
    throw new Error('Deadline must be a valid ISO calendar date.');
  }
  if (!statuses.some(status => status === config.status)) {
    throw new Error('Invalid campaign status.');
  }
  return { ...config, status: config.status as Status };
}

export function getProgress(count: number | null, total: number | null) {
  const known = count !== null && total !== null;
  const complete = known && count >= total;
  return {
    complete,
    percent: known ? (total === 0 ? 100 : Math.min(100, 100 * count / total)) : null,
    extra: known ? Math.max(0, count - total) : 0,
  };
}
