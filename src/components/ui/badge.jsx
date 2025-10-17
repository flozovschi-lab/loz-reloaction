
export function Badge({ children, variant='default', className='' }) {
  const cls = variant==='secondary'
    ? 'bg-gray-100 text-gray-900'
    : 'bg-black text-white'
  return <span className={`inline-block text-xs px-3 py-1 rounded-full ${cls} ${className}`}>{children}</span>
}
