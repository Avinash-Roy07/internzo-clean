export const PLANS = {
  FREE: 'free',
  PRO: 'pro',
  PREMIUM: 'premium'
};

export const PLAN_PRICES = {
  [PLANS.PRO]: 999,
  [PLANS.PREMIUM]: 1499
};

export const hasAccess = (userPlan, requiredPlan) => {
  const order = ['free', 'pro', 'premium'];
  return order.indexOf(userPlan) >= order.indexOf(requiredPlan);
};

export const getPlanFeatures = (plan) => {
  const features = {
    [PLANS.FREE]: {
      weeks: 1,
      tasks: 'limited',
      projects: false,
      certificates: false,
      internships: false
    },
    [PLANS.PRO]: {
      weeks: 'all',
      tasks: 'full',
      projects: true,
      certificates: true,
      internships: false
    },
    [PLANS.PREMIUM]: {
      weeks: 'all',
      tasks: 'full',
      projects: true,
      certificates: true,
      internships: true
    }
  };
  return features[plan] || features[PLANS.FREE];
};