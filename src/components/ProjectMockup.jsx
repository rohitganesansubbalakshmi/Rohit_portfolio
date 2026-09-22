const palettes = {
  'Software / Education': ['#3A2E22', '#D3A354'],
  'Full-Stack Web App': ['#20262E', '#8FA6B8'],
  'AI / Automation': ['#241E2C', '#B79CD6'],
}

export default function ProjectMockup({ title, category, image }) {
  const [base, tint] = palettes[category] ?? ['#221F29', '#D3A354']

  if (image) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-line bg-surface">
        <img
          src={image}
          alt={`${title} project preview`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-line"
      style={{ background: `linear-gradient(160deg, ${base} 0%, #141219 78%)` }}
      role="img"
      aria-label={`Placeholder preview graphic for ${title}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="38" height="38" rx="9" stroke={tint} strokeWidth="1.4" opacity="0.6" />
          <path d="M13 24l6-9 4 5 4-6" stroke={tint} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="max-w-[16rem] text-xs leading-relaxed text-mist/70">
          Preview placeholder — replace with a real screenshot of {title}.
        </p>
      </div>
    </div>
  )
}
