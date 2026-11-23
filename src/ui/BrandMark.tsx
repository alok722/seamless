import { useId } from 'react'

export function BrandMark({ size = 24 }: { size?: number }) {
  const clip = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true" className="brandmark">
      <rect width="512" height="512" rx="116" className="brandmark__tile" />
      <defs>
        <clipPath id={clip}>
          <rect x="92" y="150" width="102" height="212" rx="14" />
          <rect x="205" y="150" width="102" height="212" rx="14" />
          <rect x="318" y="150" width="102" height="212" rx="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect x="80" y="140" width="352" height="232" className="brandmark__panel" />
        <path d="M80 300 C130 250 170 236 214 262 S296 300 334 258 S400 222 432 238 V372 H80Z" fill="#4ea1ff" />
        <path d="M80 330 C140 304 190 312 240 324 S350 320 432 300 V372 H80Z" fill="#0a6cdb" />
      </g>
    </svg>
  )
}
