/**
 * The scheduled jobs drawn on the home page. Each one is copied from the project's code, so
 * change a line here only when the schedule changes there.
 */
export type Schedule =
  | { kind: 'every'; minutes: number }
  /** Minutes since midnight in New York, the clock this client's nightly run follows. */
  | { kind: 'new-york'; minutes: number };

export interface Job {
  name: string;
  cadence: string;
  project: string;
  href: string;
  /** How the job reads in "Next: … at 23:00". Omitted for jobs too frequent to be news. */
  next?: string;
  schedule: Schedule;
}

export const jobs: Job[] = [
  {
    name: 'Cameras checked',
    cadence: 'every minute',
    project: 'Property control',
    href: '/work/property-control/',
    schedule: { kind: 'every', minutes: 1 },
  },
  {
    name: 'Irrigation controller synced',
    cadence: 'every 5 minutes',
    project: 'Property control',
    href: '/work/property-control/',
    schedule: { kind: 'every', minutes: 5 },
  },
  {
    name: 'Abandoned payments closed',
    cadence: 'every 5 minutes',
    project: 'Prolex calculators',
    href: '/work/prolex-calculators/',
    schedule: { kind: 'every', minutes: 5 },
  },
  {
    name: 'Forecast checked, watering paused if needed',
    cadence: 'every hour',
    project: 'Property control',
    href: '/work/property-control/',
    next: 'forecast check',
    schedule: { kind: 'every', minutes: 60 },
  },
  {
    name: 'New invoices and rebates pulled in',
    cadence: 'every day at 7 PM in New York',
    project: 'Logistics accounting',
    href: '/work/logistics-accounting/',
    next: 'nightly accounting sync',
    schedule: { kind: 'new-york', minutes: 19 * 60 },
  },
];
