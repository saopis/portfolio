type IconProps = {
  name:
    | 'code'
    | 'network'
    | 'database'
    | 'shield'
    | 'chevron'
    | 'phone'
    | 'mail'
    | 'cross'
    | 'close'
    | 'sparkle'
  className?: string
}

export function Icon({ name, className = '' }: IconProps) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  switch (name) {
    case 'code':
      return (
        <svg {...common}>
          <path d="M8 7 3 12l5 5" />
          <path d="m16 7 5 5-5 5" />
          <path d="m13 5-2 14" />
        </svg>
      )
    case 'network':
      return (
        <svg {...common}>
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="5" cy="18" r="2.2" />
          <circle cx="19" cy="18" r="2.2" />
          <path d="M12 7.2v4.3M12 11.5 6.4 16.2M12 11.5l5.6 4.7" />
        </svg>
      )
    case 'database':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
          <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" />
          <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3 5 6.2v5.3c0 4.1 2.8 7.8 7 8.9 4.2-1.1 7-4.8 7-8.9V6.2L12 3Z" />
          <path d="m9.2 12 1.9 1.9 3.7-3.8" />
        </svg>
      )
    case 'chevron':
      return (
        <svg {...common}>
          <path d="m7 10 5 5 5-5" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...common}>
          <path d="M7.2 3.8h2.4l1.2 3.2-1.6 1.1a11.4 11.4 0 0 0 5.7 5.7l1.1-1.6 3.2 1.2v2.4c0 .7-.5 1.3-1.2 1.4A14.8 14.8 0 0 1 3.8 8.4c.1-.7.7-1.2 1.4-1.2Z" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="m4.5 7.5 7.5 5.5 7.5-5.5" />
        </svg>
      )
    case 'cross':
      return (
        <svg {...common}>
          <path d="M12 6v12M6 12h12" />
        </svg>
      )
    case 'close':
      return (
        <svg {...common}>
          <path d="m7 7 10 10M17 7 7 17" />
        </svg>
      )
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="m12 3 1.2 3.6L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.4L12 3Z" />
          <path d="M5 5.5 6 8l2.5.8L6 9.5 5 12l-1-2.5L1.5 8.8 4 8l1-2.5Z" opacity="0.75" />
        </svg>
      )
  }
}
