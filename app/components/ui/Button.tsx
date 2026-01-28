import Link from 'next/link'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-105 active:scale-100 focus:ring-blue-500',
    secondary:
      'bg-gradient-to-r from-zinc-700 to-zinc-800 text-white shadow-lg shadow-zinc-500/25 hover:shadow-xl hover:shadow-zinc-500/30 hover:scale-105 active:scale-100 focus:ring-zinc-500',
    ghost:
      'bg-white/10 dark:bg-zinc-900/10 text-zinc-900 dark:text-zinc-100 border border-zinc-200/50 dark:border-zinc-800/50 hover:bg-white/20 dark:hover:bg-zinc-900/20 hover:scale-105 active:scale-100 focus:ring-zinc-500',
  }

  const classes = `${baseClasses} ${variants[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

