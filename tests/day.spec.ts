import { expect, test } from '@playwright/test';
import { jobs } from '../src/data/jobs';
import { localClock, clock, nextRun, runsAt, sunTimes } from '../src/lib/day';

// Pure functions: once is enough, so skip the second browser project.
test.skip(({ isMobile }) => isMobile);

test('the clock follows Chișinău through daylight saving', () => {
  expect(clock(localClock(new Date('2026-12-21T22:30:00Z')).minutes)).toBe('00:30');
  expect(clock(localClock(new Date('2026-06-21T22:30:00Z')).minutes)).toBe('01:30');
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

const winter = new Date('2026-12-21T10:00:00Z');

test('the nightly sync follows New York when only one city has changed its clocks', () => {
  const sync = jobs.find((job) => job.schedule.kind === 'new-york')!;
  const at = (iso: string) => clock(runsAt(sync, new Date(iso))[0]!);
  expect(at('2026-12-21T10:00:00Z')).toBe('02:00');
  expect(at('2026-07-21T10:00:00Z')).toBe('02:00');
  expect(at('2027-03-20T10:00:00Z')).toBe('01:00');
  // Just after midnight in Chișinău it is still the day before in New York.
  expect(at('2026-12-21T23:30:00Z')).toBe('02:00');
});

test('the next job wraps past midnight and never names a constant one', () => {
  expect(nextRun(jobs, winter, 23 * 60 + 30)).toMatchObject({ at: 0, wait: 30 });
  // Two jobs run at 02:00; the nightly one is the news.
  expect(nextRun(jobs, winter, 90).job.next).toBe('nightly accounting sync');
  for (let minute = 0; minute < 1440; minute += 7) {
    const next = nextRun(jobs, winter, minute);
    expect(next.job.next).toBeTruthy();
    expect(next.wait).toBeGreaterThan(0);
    expect(next.wait).toBeLessThanOrEqual(60);
  }
});
