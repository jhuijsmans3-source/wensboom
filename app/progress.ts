export const statuses = ['preparation', 'active', 'closed', 'completed'] as const;
export type Status = typeof statuses[number];

export function validateConfig(config: {
  edition: number;
  deadline: string;
  status: string;
  totalWishes: number | null;
  receivedGifts: number | null;
}) {
  for (const count of [config.totalWishes, config.receivedGifts]) {
    if (count !== null && (!Number.isSafeInteger(count) || count < 0)) {
      throw new Error('Gift counts must be nonnegative safe integers or null.');
    }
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

export function getProgress(received: number | null, total: number | null) {
  const known = received !== null && total !== null;
  const complete = known && received >= total;
  return {
    complete,
    percent: known ? (total === 0 ? 100 : Math.min(100, 100 * received / total)) : null,
    extra: known ? Math.max(0, received - total) : 0,
  };
}
