export const delay = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

// Retry wrapper for promises
export async function retry<T>(
  fn: () => Promise<T>,
  retries = 3,
  waitMs = 500
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) throw error;
    await delay(waitMs);
    return retry(fn, retries - 1, waitMs);
  }
}

// Parallel loading using Promise.all
export async function loadDashboardData() {
  const loadMetrics = delay(300).then(() => ({ users: 120, sales: 45 }));
  const loadNotifications = delay(500).then(() => ['Welcome', 'New Message']);
  const loadProfile = delay(200).then(() => ({ name: 'Boss', role: 'Admin' }));

  return Promise.all([loadMetrics, loadNotifications, loadProfile]);
}
