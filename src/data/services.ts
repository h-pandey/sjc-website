// One of SJC's own site photos per service, in the same order as services.items in the
// i18n files. (The stock illustrations in the client's Nov 2026 doc carried alamy and
// shutterstock watermarks, so they are not used.)
export const serviceImages = [
  '/gallery/image13.jpeg', // Structural Fabrication
  '/gallery/column-erection.jpg', // Erection & Alignment
  '/gallery/image12.jpeg', // Pipelines & Ducting
  '/gallery/image11.jpeg', // Equipment Erection
  '/gallery/image23.jpeg', // Manpower Supply
  '/gallery/erection-work-sms-site.jpg', // Maintenance & Shutdowns
  '/gallery/image9.jpeg', // General Order Supply
  '/gallery/image14.jpeg', // Safety & Quality
] as const

/** Map colours for the TSK Phase-II plant areas. */
export const areaColour: Record<string, string> = {
  'BF-2': '#b5452b',
  CRM: '#d9772b',
  'Pellet Plant': '#6d8aa8',
}

/** Progress of an active project as a percentage, or -1 when it is open-ended ("Ongoing"). */
export function progressPercent(progress: string): number {
  const m = progress.match(/(\d+)\s*%/)
  if (m) return Number(m[1])
  return /complete/i.test(progress) ? 100 : -1
}
