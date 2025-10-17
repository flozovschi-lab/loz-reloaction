
/* eslint-disable react/prop-types */
export function Textarea(props) {
  return <textarea {...props} className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500 ${props.className || ''}`} />
}
