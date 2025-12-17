export function LogoMark(props) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="36"
      height="36"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <defs>
        <linearGradient id="moviesMark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect x="6" y="10" width="52" height="44" rx="14" fill="url(#moviesMark)" />
      <path
        d="M18 44V20h6l8 12 8-12h6v24h-6V30.4l-8 11.8-8-11.8V44h-6Z"
        fill="rgba(0,0,0,0.72)"
      />
      <path
        d="M10 18h6M10 26h6M10 34h6M48 18h6M48 26h6M48 34h6"
        stroke="rgba(0,0,0,0.55)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function LogoWordmark() {
  return (
    <span className="brand__text">
      MOV<span className="brand__textAccent">IES</span>
    </span>
  )
}


