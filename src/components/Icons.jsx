export function ArrowUpRight({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowDown({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4v15M6.5 13.5 12 19l5.5-5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowLeft({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m14.5 5-7 7 7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowRight({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m9.5 5 7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Play({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m9 6 9 6-9 6V6Z" fill="currentColor" />
    </svg>
  )
}

export function Close({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function Plus({ size = 18, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function FrameMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <path d="M8 28V8h20M52 8h20v20M72 52v20H52M28 72H8V52" stroke="currentColor" strokeWidth="1.5" />
      <rect x="25" y="25" width="30" height="30" stroke="currentColor" strokeWidth="1.5" />
      <path d="m36 31 13 9-13 9V31Z" fill="currentColor" />
    </svg>
  )
}

export function SparkMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M32 3c1.8 15.4 5.8 23.4 13.6 28.9C51.8 35.2 59.3 37.5 61 39c-15.4 1.8-23.4 5.8-28.9 13.6C28.7 57.8 26.4 60.8 25 63 23.2 47.6 19.2 39.6 11.4 34.1 6.7 30.7 2.2 28.7 1 27c15.4-1.8 23.4-5.8 28.9-13.6C33.7 8.7 36.4 3.6 32 3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CutMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="22" cy="57" r="9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="58" cy="57" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="m28 50 36-38M52 50 16 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M41 38v24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  )
}

export function LightMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <path d="M40 8v10M40 62v10M8 40h10M62 40h10M17.4 17.4l7.1 7.1M55.5 55.5l7.1 7.1M62.6 17.4l-7.1 7.1M24.5 55.5l-7.1 7.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="40" cy="40" r="15" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="40" cy="40" r="4" fill="currentColor" />
    </svg>
  )
}

export function LinkMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="27" cy="40" r="13" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="53" cy="40" r="13" stroke="currentColor" strokeWidth="1.5" />
      <path d="M33 40h14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 15h14M54 65h14" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  )
}

export function SoundBars({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 22 16" fill="none" aria-hidden="true">
      <path d="M2 9v2M6 5v8M10 2v12M14 6v6M18 8v2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}
