import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'

type BaseProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}

type NeonButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement>

type NeonLinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

function getClasses(
  variant: 'primary' | 'secondary',
  className?: string
) {
  const base =
    'inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-medium transition-all duration-300'

  const styles =
    variant === 'primary'
      ? 'bg-neon-purple text-white shadow-[0_0_30px_rgba(123,47,255,0.35)] hover:bg-glow-purple'
      : 'border border-glow-purple/30 bg-white/5 text-white hover:border-glow-purple/60 hover:bg-white/10'

  return `${base} ${styles} ${className ?? ''}`
}

export function NeonLink({
  children,
  variant = 'primary',
  className,
  ...props
}: NeonLinkProps) {
  return (
    <a
      className={getClasses(variant, className)}
      {...props}
    >
      {children}
    </a>
  )
}

export function NeonButton({
  children,
  variant = 'primary',
  className,
  ...props
}: NeonButtonProps) {
  return (
    <button
      className={getClasses(variant, className)}
      {...props}
    >
      {children}
    </button>
  )
}