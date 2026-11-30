// Scenario estimate only: vocational training completion impact.
// Impact days = completed enrollments × estimated program credit days (capped at 40 per year).
export function estimateRac(program) {
  const hours = Math.max(0, Number(program.courseHours) || 0);
  const completed = Math.max(0, Math.floor(Number(program.participantsCompleted) || 0));
  const daysPerEnrollment = Math.min(40, Math.floor(hours / 52) * 10);
  return { hours, completed, daysPerEnrollment, days: daysPerEnrollment * completed };
}

// India Justice Report 2025, average expenditure per incarcerated person per day (2022–23).
export const DAILY_CORRECTIONAL_COST_INR = 121;

export function estimatedSavings(days, dailyRate = DAILY_CORRECTIONAL_COST_INR) {
  return Math.max(0, Number(days) || 0) * Math.max(0, Number(dailyRate) || 0);
}
