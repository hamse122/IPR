import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface InertButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'default' | 'donate' | 'learn' | 'coloredbox' | 'subscribe' | 'viewall' | 'nav' | 'social'
}

/** Button with no navigation — local demo mode. */
export default function InertButton({
  children,
  className = '',
  variant = 'default',
  type = 'button',
  ...props
}: InertButtonProps) {
  return (
    <button
      type={type}
      className={`inert-btn inert-btn--${variant}${className ? ` ${className}` : ''}`}
      {...props}
    >
      {children}
    </button>
  )
}
