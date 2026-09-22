// A small recurring motif: four connected nodes standing in for
// Design + Development + AI + Automation. Used sparingly next to
// section headings instead of a generic all-caps eyebrow label.
export default function NodeMark({ className = '' }) {
  return (
    <svg
      className={className}
      width="46"
      height="20"
      viewBox="0 0 46 20"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 16L23 4L42 16" stroke="#2C2833" strokeWidth="1.4" />
      <path d="M4 16L23 10" stroke="#2C2833" strokeWidth="1.4" />
      <circle cx="4" cy="16" r="2.5" fill="#F3F0EA" />
      <circle cx="23" cy="4" r="2.5" fill="#D3A354" />
      <circle cx="23" cy="10" r="2" fill="#9A94A6" />
      <circle cx="42" cy="16" r="2.5" fill="#F3F0EA" />
    </svg>
  )
}
