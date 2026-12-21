import { expect, test } from '@playwright/test';
import { jobs } from '../src/data/jobs';
import { chisinauClock, clock, nextRun, runsAt, sunTimes } from '../src/lib/day';

// Pure functions: once is enough, so skip the second browser project.
test.skip(({ isMobile }) => isMobile);

test('the clock follows Chișinău through daylight saving', () => {
  expect(clock(chisinauClock(new Date('2026-12-21T22:30:00Z')).minutes)).toBe('00:30');
  expect(clock(chisinauClock(new Date('2026-06-21T22:30:00Z')).minutes)).toBe('01:30');
});

test('sunrise and sunset match the almanac within three minutes', () => {
  const near = (actual: number, h: number, m: number) =>
    expect(Math.abs(actual - (h * 60 + m)), clock(actual)).toBeLessThanOrEqual(3);
  const winter = sunTimes(new Date('2026-12-21T10:00:00Z'));
  near(winter.sunrise, 7, 48);
  near(winter.sunset, 16, 17);
  const summer = sunTimes(new Date('2026-06-21T10:00:00Z'));
  near(summer.sunrise, 5, 9);
  near(summer.sunset, 21, 3);
});

test('the next job wraps past midnight and never names a constant one', () => {
  const sun = { sunrise: 468, sunset: 977 };
  expect(nextRun(jobs, sun, 23 * 60 + 30)).toMatchObject({ at: 0, wait: 30 });
  // Two jobs run at 02:00; the nightly one is the news.
  expect(nextRun(jobs, sun, 90).job.next).toBe('nightly accounting sync');
  for (let minute = 0; minute < 1440; minute++) {
    const next = nextRun(jobs, sun, minute);
    expect(next.job.next).toBeTruthy();
    expect(next.wait).toBeGreaterThan(0);
    expect(next.wait).toBeLessThanOrEqual(60);
  }
});

test('every job has at least one run a day', () => {
  for (const job of jobs) expect(runsAt(job, { sunrise: 468, sunset: 977 })).not.toHaveLength(0);
});
