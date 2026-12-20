'use client'

import { motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'

type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onAnimationEnd'>

type ButtonProps = NativeButtonProps & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive' | 'success' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export function Button({
  variant='primary',
  size='md',
  loading=false,
  leftIcon,
  rightIcon,
  children,
  className='',
  disabled,
  onClick,
  type='button',
  name,
  id,
  'aria-label': ariaLabel,
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.12, ease: 'easeOut' }}
      className={`st-button st-button-${variant} st-button-${size} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading}
      aria-label={ariaLabel}
      onClick={onClick}
      type={type}
      name={name}
      id={id}
    >
      {loading ? <span className="st-spinner" aria-hidden="true" /> : leftIcon}
      <span>{children}</span>
      {rightIcon}
    </motion.button>
  )
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  helper?: string
  error?: string
  success?: string
  prefixIcon?: ReactNode
  suffixIcon?: ReactNode
}

export function Input({ label, helper, error, success, prefixIcon, suffixIcon, id, ...props }: InputProps) {
  const inputId = id ?? props.name
  return (
    <label className="st-field" htmlFor={inputId}>
      {label ? <span className="st-field-label">{label}</span> : null}
      <span className={`st-input-wrap ${error ? 'st-input-error' : ''}`}>
        {prefixIcon}
        <input id={inputId} aria-invalid={Boolean(error)} aria-describedby={helper || error || success ? `${inputId}-message` : undefined} {...props} />
        {suffixIcon}
      </span>
      {helper || error || success ? <span id={inputId ? `${inputId}-message` : undefined} className={`st-field-message ${error ? 'error' : success ? 'success' : ''}`}>{error ?? success ?? helper}</span> : null}
    </label>
  )
}

export function CurrencyInput(props: Omit<InputProps, 'prefixIcon'>) {
  return <Input {...props} prefixIcon={<span className="st-currency">₹</span>} />
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { label?: string; helper?: string }

export function Select({ label, helper, children, id, ...props }: SelectProps) {
  const selectId = id ?? props.name
  return (
    <label className="st-field" htmlFor={selectId}>
      {label ? <span className="st-field-label">{label}</span> : null}
      <span className="st-select-wrap">
        <select id={selectId} {...props}>{children}</select>
        <ChevronDown size={16} aria-hidden="true" />
      </span>
      {helper ? <span className="st-field-message">{helper}</span> : null}
    </label>
  )
}

export function Badge({ children, tone='neutral', className='' }: { children: ReactNode; tone?: 'neutral' | 'success' | 'warning' | 'error' | 'info' | 'lime'; className?: string }) {
  return <span className={`st-badge st-badge-${tone} ${className}`}>{children}</span>
}

export function Avatar({ name, initials, size='md', status }: { name: string; initials?: string; size?: 'sm' | 'md' | 'lg'; status?: 'online' | 'busy' | 'offline' }) {
  const fallback = initials ?? name.split(' ').map((part) => part[0]).join('').slice(0, 2)
  return (
    <span className={`st-avatar st-avatar-${size}`} aria-label={name}>
      {fallback.toUpperCase()}
      {status ? <span className={`st-avatar-status st-avatar-status-${status}`} /> : null}
    </span>
  )
}

export function Tabs({ items, active, onChange }: { items: string[]; active: string; onChange: (item: string) => void }) {
  return (
    <div className="st-tabs" role="tablist" aria-label="Tabs">
      {items.map((item) => (
        <button key={item} type="button" role="tab" aria-selected={active === item} className={active === item ? 'active' : ''} onClick={() => onChange(item)}>{item}</button>
      ))}
    </div>
  )
}

export function Tooltip({ children, label }: { children: ReactNode; label: string }) {
  return <span className="st-tooltip" tabIndex={0} aria-label={label}>{children}<span role="tooltip">{label}</span></span>
}

export function Dialog({ open, title, children, onClose }: { open: boolean; title: string; children: ReactNode; onClose: () => void }) {
  if (!open) return null
  return (
    <motion.div className="st-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="presentation" onMouseDown={onClose}>
      <motion.section role="dialog" aria-modal="true" aria-labelledby="st-dialog-title" className="st-dialog" initial={{ opacity: 0, scale: 0.96, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.32, ease: [0.2,0,0,1] }} onMouseDown={(event) => event.stopPropagation()}>
        <header><h2 id="st-dialog-title">{title}</h2><button type="button" aria-label="Close dialog" onClick={onClose}><X size={18} /></button></header>
        {children}
      </motion.section>
    </motion.div>
  )
}

export function Sheet({ open, title, children, onClose }: { open: boolean; title: string; children: ReactNode; onClose: () => void }) {
  if (!open) return null
  return (
    <motion.div className="st-sheet-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="presentation" onMouseDown={onClose}>
      <motion.aside role="dialog" aria-modal="true" aria-label={title} className="st-sheet" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.32, ease: [0.2,0,0,1] }} onMouseDown={(event) => event.stopPropagation()}>
        <header><h2>{title}</h2><button type="button" aria-label="Close sheet" onClick={onClose}><X size={18} /></button></header>
        {children}
      </motion.aside>
    </motion.div>
  )
}
