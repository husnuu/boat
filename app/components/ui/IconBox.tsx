import { ReactNode } from 'react'

interface IconBoxProps {
  children: ReactNode
  className?: string
}

export default function IconBox({ children, className = '' }: IconBoxProps) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/50 p-2 shadow-sm backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  )
}

