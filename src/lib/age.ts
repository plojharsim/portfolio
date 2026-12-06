const BIRTH_DATE = { year: 2010, month: 9, day: 16 };

export const getAge = (now: Date = new Date()): number => {
  const hadBirthday =
    now.getMonth() + 1 > BIRTH_DATE.month ||
    (now.getMonth() + 1 === BIRTH_DATE.month && now.getDate() >= BIRTH_DATE.day);
  return now.getFullYear() - BIRTH_DATE.year - (hadBirthday ? 0 : 1);
};

const CODING_START = { year: 2021, month: 10 };

/** Celé roky od října 2021, kdy jsem začal programovat. */
export const getCodingYears = (now: Date = new Date()): number => {
  const months = (now.getFullYear() - CODING_START.year) * 12 + (now.getMonth() + 1 - CODING_START.month);
  return Math.max(0, Math.floor(months / 12));
};
