
import React from 'react'

export function Button({ children, asChild, className = '', size = 'base', variant = 'default', ...props }) {
  const sizes = {
    lg: 'px-5 py-3 text-base',
    base: 'px-4 py-2 text-sm'
  }
  const variants = {
    default: 'bg-black text-white hover:bg-black/90',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
  }
  const cls = `inline-flex items-center justify-center rounded-md ${sizes[size] || sizes.base} ${variants[variant] || variants.default} ${className}`
  if (asChild) return React.cloneElement(children, { className: `${children.props.className ?? ''} ${cls}` })
  return <button className={cls} {...props}>{children}</button>
}
