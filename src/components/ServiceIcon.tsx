import type { ReactNode } from 'react'

const accent = '#b45309'

/** Line icons for the eight services, in the same order as services.items. */
const paths: ReactNode[] = [
  // Structural fabrication: an I-section
  <path key="fab" d="M8 9h32M8 39h32M24 9v30M8 13h32M8 35h32" />,
  // Erection & alignment: a column with a hook
  <g key="ere">
    <path d="M10 42V8h22M32 8v9" />
    <path d="M32 17a4 4 0 1 1-4 4" stroke={accent} />
    <path d="M6 42h14" />
  </g>,
  // Pipelines & ducting
  <g key="pipe">
    <path d="M4 16h20a8 8 0 0 1 8 8v20M4 26h12a6 6 0 0 1 6 6v12" />
    <path d="M28 30h8M18 36h8" stroke={accent} />
  </g>,
  // Equipment erection: a gear
  <g key="eq">
    <circle cx="24" cy="24" r="7" stroke={accent} />
    <path d="M24 6v7M24 35v7M6 24h7M35 24h7M11 11l5 5M32 32l5 5M37 11l-5 5M16 32l-5 5" />
  </g>,
  // Manpower supply: a hard hat
  <g key="man">
    <path d="M9 32a15 15 0 0 1 30 0z" />
    <path d="M6 32h36M24 17v-5" stroke={accent} />
    <path d="M14 38h20" />
  </g>,
  // Maintenance & shutdowns: a spanner
  <path key="mnt" d="M33 7a9 9 0 0 0-10 12L8 34l5 5 15-15a9 9 0 0 0 12-10l-6 6-5-1-1-5z" />,
  // General order supply: a crate
  <g key="sup">
    <path d="M8 15l16-8 16 8v18l-16 8-16-8z" />
    <path d="M8 15l16 8 16-8M24 23v18" stroke={accent} />
  </g>,
  // Safety & quality: a shield with a tick
  <g key="saf">
    <path d="M24 6l15 6v10c0 10-6 17-15 20C15 39 9 32 9 22V12z" />
    <path d="M17 23l5 5 9-9" stroke={accent} />
  </g>,
]

export function ServiceIcon({ index, className = 'h-12 w-12' }: { index: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="#13213a"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[index] ?? paths[0]}
    </svg>
  )
}
