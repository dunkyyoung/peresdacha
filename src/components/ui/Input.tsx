import React from 'react'
type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }
export default function Input({label,error,className='',...props}:Props){
  return (
    <label className="block">
      {label ? <div className="mb-1 text-sm font-medium text-slate-700">{label}</div> : null}
      <input className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-300 ${error?'border-red-400':'border-slate-200'} ${className}`} {...props}/>
      {error ? <div className="mt-1 text-xs text-red-600">{error}</div> : null}
    </label>
  )
}
