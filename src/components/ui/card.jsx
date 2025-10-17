
import React from 'react'
export function Card({ className = '', children }) {
  return <div className={`border bg-white ${className}`}>{children}</div>
}
export function CardHeader({ children }) {
  return <div className="px-4 pt-4">{children}</div>
}
export function CardTitle({ children, className = '' }) {
  return <div className={`font-semibold ${className}`}>{children}</div>
}
export function CardContent({ children, className = '' }) {
  return <div className={`px-4 pb-4 ${className}`}>{children}</div>
}
