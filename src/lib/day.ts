import type { Job } from '../data/jobs';

export const DAY = 1440;
const CHISINAU = { lat: 47.0105, lon: 28.8638, timeZone: 'Europe/Chisinau' };

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Year, month, day, and minutes since midnight, in Chișinău unless told otherwise. */
export function localClock(date: Date, timeZone = CHISINAU.timeZone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    minutes: get('hour') * 60 + get('minute'),
  };
}

/** Sunrise and sunset in Chișinău for the date's local day, in local minutes since midnight. */
export function sunTimes(date: Date) {
  const { year, month, day } = localClock(date);
  const noonUtc = Date.UTC(year, month - 1, day, 12);
  const dayOfYear = Math.round((noonUtc - Date.UTC(year, 0, 1, 12)) / 86_400_000) + 1;

  // NOAA's low-accuracy solar equations: good to about a minute at this latitude.
  const g = ((2 * Math.PI) / 365) * (dayOfYear - 1);
  const equationOfTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(g) -
      0.032077 * Math.sin(g) -
      0.014615 * Math.cos(2 * g) -
      0.040849 * Math.sin(2 * g));
  const declination =
    0.006918 -
    0.399912 * Math.cos(g) +
    0.070257 * Math.sin(g) -
    0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) +
    0.00148 * Math.sin(3 * g);
  const lat = rad(CHISINAU.lat);
  const hourAngle =
    Math.acos(
      Math.cos(rad(90.833)) / (Math.cos(lat) * Math.cos(declination)) -
        Math.tan(lat) * Math.tan(declination),
    ) *
    (180 / Math.PI);

  // At noon UTC the local clock already shows the day's offset, daylight saving included.
  const offset = localClock(new Date(noonUtc)).minutes - 720;
  const solarNoon = 720 - 4 * CHISINAU.lon - equationOfTime + offset;
  return {
    sunrise: Math.round(solarNoon - 4 * hourAngle),
    sunset: Math.round(solarNoon + 4 * hourAngle),
  };
}

export type Sun = ReturnType<typeof sunTimes>;

/** Minutes since midnight in Chișinău at which the job runs on the date's day. */
export function runsAt({ schedule }: Job, date: Date): number[] {
  if (schedule.kind === 'every') {
    return Array.from({ length: DAY / schedule.minutes }, (_, i) => i * schedule.minutes);
  }
  // The two cities change their clocks on different weekends, so the gap is measured, not assumed.
  const ahead = localClock(date).minutes - localClock(date, 'America/New_York').minutes;
  return [(schedule.minutes + ahead + DAY) % DAY];
}

/** The first noteworthy run after the given minute, wrapping past midnight. */
export function nextRun(jobs: Job[], date: Date, minute: number) {
  return jobs
    .filter((job) => job.next)
    .flatMap((job) => {
      const runs = runsAt(job, date);
      return runs.map((at) => ({
        job,
        at,
        wait: (at - minute + DAY) % DAY || DAY,
        perDay: runs.length,
      }));
    })
    .reduce((a, b) => {
      if (a.wait !== b.wait) return a.wait < b.wait ? a : b;
      // At the same minute, the rarer job is the more interesting one.
      return a.perDay <= b.perDay ? a : b;
    });
}

export function clock(minute: number) {
  const m = ((minute % DAY) + DAY) % DAY;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

/** The sky over Chișinău as a left-to-right gradient from midnight to midnight. */
export function skyGradient({ sunrise, sunset }: Sun) {
  const at = (minute: number) => `${((minute / DAY) * 100).toFixed(2)}%`;
  return `linear-gradient(to right in oklab,
    var(--sky-night) ${at(sunrise - 75)},
    var(--sky-twilight) ${at(sunrise)},
    var(--sky-day) ${at(sunrise + 90)},
    var(--sky-day) ${at(sunset - 90)},
    var(--sky-twilight) ${at(sunset)},
    var(--sky-night) ${at(sunset + 75)})`;
}
