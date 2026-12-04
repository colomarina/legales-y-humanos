import type { ReactNode } from 'react'
import { Arrow } from './Arrow'
import './Button.css'

export type ButtonTone = 'warm' | 'blue' | 'paper' | 'outline'

export function buttonClassName(tone: ButtonTone = 'warm'): string {
  return `button button--${tone}`
}

interface ButtonProps {
  href: string
  tone?: ButtonTone
  onClick?: () => void
  children: ReactNode
}

export function Button({ href, tone = 'warm', onClick, children }: ButtonProps) {
  return (
    <a className={buttonClassName(tone)} href={href} onClick={onClick}>
      <span className="button__label">{children}</span>
      <Arrow />
    </a>
  )
}
