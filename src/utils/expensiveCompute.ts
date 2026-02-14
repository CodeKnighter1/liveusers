import type { User } from '@/types/users';

export interface ComputedUserMetrics {
  activityScore: number;
  tenureMonths: number;
  riskLevel: 'low' | 'medium' | 'high';
  lastLoginDays: number;
}

export const expensiveCompute = (user: User): ComputedUserMetrics => {
  // Simulate expensive computation
  let result = 0;
  for (let i = 0; i < 10000; i++) {
    result += Math.sqrt(i) * Math.random();
  }

  const joinDate = new Date(user.joinDate);
  const lastLogin = new Date(user.lastLogin);
  const now = new Date();

  const tenureMonths = Math.floor(
    (now.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24 * 30)
  );

  const lastLoginDays = Math.floor(
    (now.getTime() - lastLogin.getTime()) / (1000 * 60 * 60 * 24)
  );

  // Activity score based on status and last login
  let activityScore = 0;
  if (user.status === 'active') activityScore += 50;
  if (lastLoginDays < 7) activityScore += 30;
  else if (lastLoginDays < 30) activityScore += 20;
  else activityScore += 5;
  if (tenureMonths > 12) activityScore += 20;

  // Risk level calculation
  let riskLevel: 'low' | 'medium' | 'high';
  if (user.status === 'inactive' || lastLoginDays > 60) {
    riskLevel = 'high';
  } else if (lastLoginDays > 30 || user.status === 'pending') {
    riskLevel = 'medium';
  } else {
    riskLevel = 'low';
  }

  return {
    activityScore,
    tenureMonths,
    riskLevel,
    lastLoginDays,
  };
};

export const memoizedExpensiveCompute = (() => {
  const cache = new Map<string, ComputedUserMetrics>();

  return (user: User): ComputedUserMetrics => {
    const cacheKey = `${user.id}-${user.status}-${user.lastLogin}`;
    
    const cachedResult = cache.get(cacheKey);
    if (cachedResult) {
      return cachedResult;
    }

    const result = expensiveCompute(user);
    cache.set(cacheKey, result);

    // Prevent memory leak - keep cache size under 1000
    if (cache.size > 1000) {
      const firstKey = cache.keys().next().value;
      if (firstKey !== undefined) {
        cache.delete(firstKey);
      }
    }

    return result;
  };
})();